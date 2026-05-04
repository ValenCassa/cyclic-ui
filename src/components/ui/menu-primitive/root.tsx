import { type ReactNode, useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  FloatingTree,
  autoUpdate,
  flip,
  offset,
  safePolygon,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useFloatingNodeId,
  useFloatingParentNodeId,
  useFloatingTree,
  useHover,
  useInteractions,
  useListNavigation,
  useRole,
  useTypeahead,
} from "@floating-ui/react";
import type { Placement } from "@floating-ui/react";
import {
  type MenuComputedResult,
  type MenuItemDescriptor,
  MenuRootContext,
  type MenuRootContextValue,
  useMenuRootContext,
} from "./context";

export interface MenuRootProps {
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Internal: marks this root as a submenu. */
  isSub?: boolean;
  /** Sub label — used as breadcrumb segment when search surfaces descendant items. */
  subLabel?: string;
  /**
   * Produce dynamic search results from the active query. Whenever any
   * ancestor (or this root itself) has a non-empty `query`, this is called
   * with that query string; the returned items are registered as ordinary
   * descriptors and so participate in flat search results — including the
   * breadcrumb cascade. Use it for things like a Date sub that turns
   * "2 days ago" into a real `Date`.
   */
  computeResults?: (query: string) => MenuComputedResult[];
  /** Default placement for this menu's positioner. */
  placement?:
    | "top"
    | "top-start"
    | "top-end"
    | "right"
    | "right-start"
    | "right-end"
    | "bottom"
    | "bottom-start"
    | "bottom-end"
    | "left"
    | "left-start"
    | "left-end";
}

const TREE_CLOSE_ALL = "menu:close-all";

function isKeyboardActivation(event: Event): boolean {
  if (event.type === "keydown" || event instanceof KeyboardEvent) return true;
  // Browser-synthesized *click* from Enter/Space on a focused button has
  // detail===0. We must check `type === "click"` as well — `mouseenter` /
  // `mouseleave` / `mousemove` (which `useHover` fires) are also MouseEvents
  // with detail===0 but should NOT be treated as keyboard activation.
  if (event instanceof MouseEvent && event.type === "click" && event.detail === 0) return true;
  return false;
}

/**
 * Custom transition-status hook modelled on base-ui's implementation
 * (`packages/react/src/internals/useTransitionStatus.ts`). The crucial
 * difference vs floating-ui's `useTransitionStatus` is that the status
 * transitions are made SYNCHRONOUSLY DURING RENDER, not in a layout effect
 * — so the very first commit after `open` flips to true already carries
 * `data-starting-style`. A `requestAnimationFrame` then clears it next
 * frame, which is what triggers the CSS transition.
 *
 * Returns `'starting' | 'ending' | undefined`.
 */
type TransitionStatus = "starting" | "ending" | undefined;

function useMenuTransitionStatus(open: boolean): TransitionStatus {
  const [status, setStatus] = useState<TransitionStatus>(undefined);
  const prevOpenRef = useRef(open);

  // Synchronous state derivation during render — flips at the same commit
  // that carries the new `open` value, so the first paint shows the
  // starting-style state.
  if (open && prevOpenRef.current === false) {
    prevOpenRef.current = true;
    setStatus("starting");
  } else if (!open && prevOpenRef.current === true) {
    prevOpenRef.current = false;
    setStatus("ending");
  }

  // Clear `starting` after the next animation frame so CSS transitions
  // run from the starting-style state to the open state.
  useEffect(() => {
    if (status !== "starting") return;
    const frame = requestAnimationFrame(() => setStatus(undefined));
    return () => cancelAnimationFrame(frame);
  }, [status]);

  // Clear `ending` after the close transition finishes.
  useEffect(() => {
    if (status !== "ending") return;
    const id = setTimeout(() => setStatus(undefined), 150);
    return () => clearTimeout(id);
  }, [status]);

  return status;
}

/**
 * Maps a final floating placement (after collision detection) to a
 * `transform-origin` value, so the popup scales out from its anchor edge.
 *
 * `bottom-start` → `top left` (popup is below trigger, aligned to start →
 * scale grows from the top-left corner of the popup).
 */
function computeTransformOrigin(placement: Placement): string {
  const [side, alignment] = placement.split("-") as [string, string | undefined];
  const oppositeSide: Record<string, string> = {
    top: "bottom",
    bottom: "top",
    left: "right",
    right: "left",
  };
  const opposite = oppositeSide[side] ?? "center";

  let crossAxis = "center";
  if (alignment === "start") {
    crossAxis = side === "left" || side === "right" ? "top" : "left";
  } else if (alignment === "end") {
    crossAxis = side === "left" || side === "right" ? "bottom" : "right";
  }

  if (side === "top" || side === "bottom") return `${crossAxis} ${opposite}`;
  return `${opposite} ${crossAxis}`;
}

function MenuRootInner({
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  isSub = false,
  subLabel,
  placement,
  computeResults,
}: MenuRootProps) {
  const parent = useMenuRootContext(true);
  const tree = useFloatingTree();
  const nodeId = useFloatingNodeId();

  const [openUncontrolled, setOpenUncontrolled] = useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : openUncontrolled;

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const setOpen = useCallback(
    (next: boolean, event?: Event) => {
      if (!isControlled) setOpenUncontrolled(next);
      onOpenChange?.(next);
      // When the menu is opened via the keyboard, pre-highlight the first
      // item so keyboard users land on something. There are two flavours:
      //   1. A real KeyboardEvent (e.g. ArrowDown on the trigger via
      //      useListNavigation's `openOnArrowKeyDown`).
      //   2. The synthetic click the browser fires when Enter/Space is
      //      pressed on a focused <button> — that comes through as a
      //      MouseEvent with `detail === 0`. (This is the same trick
      //      base-ui uses in `useEnhancedClickHandler`.)
      if (next && event && isKeyboardActivation(event)) {
        setActiveIndex(0);
      }
    },
    [isControlled, onOpenChange],
  );
  const [query, setQuery] = useState("");
  const [hasSearch, setHasSearch] = useState(false);

  const elementsRef = useRef<Array<HTMLElement | null>>([]);
  const labelsRef = useRef<Array<string | null>>([]);

  /* ---------- Descriptor registry ----------
   *
   * Each leaf item registers a descriptor with this Root via context.
   * If this Root is a Sub, it ALSO forwards the descriptor up to its parent
   * with its own subLabel prepended to the breadcrumb path. This recursion
   * means the very top Root holds descriptors for every leaf in the tree,
   * each with its full breadcrumb.
   */
  const [descriptors, setDescriptors] = useState<MenuItemDescriptor[]>([]);
  const descriptorsMapRef = useRef<Map<string, MenuItemDescriptor>>(new Map());

  // The registration function must remain referentially stable across renders,
  // otherwise descendant items' useEffect deps shift on every parent re-render
  // — causing them to re-register, which re-renders the parent again (infinite
  // loop). We point a stable `useCallback` at a `useRef` that we keep current.
  const registerLatestRef = useRef<((d: MenuItemDescriptor) => () => void) | null>(null);
  registerLatestRef.current = (d: MenuItemDescriptor) => {
    descriptorsMapRef.current.set(d.id, d);
    setDescriptors(Array.from(descriptorsMapRef.current.values()));

    let unregisterFromParent: (() => void) | undefined;
    if (parent && isSub && subLabel) {
      unregisterFromParent = parent.registerDescriptor({
        ...d,
        path: [subLabel, ...d.path],
        // Include the sub's label as a searchable term so the user can
        // surface this item by typing the *parent* path. e.g. typing
        // "settings" returns every item inside the Settings sub.
        searchTerms: [...d.searchTerms, subLabel],
      });
    }

    return () => {
      descriptorsMapRef.current.delete(d.id);
      setDescriptors(Array.from(descriptorsMapRef.current.values()));
      unregisterFromParent?.();
    };
  };
  const registerDescriptor = useCallback(
    (d: MenuItemDescriptor) => registerLatestRef.current!(d),
    [],
  );

  const floating = useFloating({
    open,
    onOpenChange: setOpen,
    nodeId,
    placement: placement ?? (isSub ? "right-start" : "bottom-start"),
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(isSub ? { mainAxis: 8, alignmentAxis: -4 } : 4),
      flip(),
      shift({ padding: 8 }),
    ],
  });

  const click = useClick(floating.context, {
    enabled: !isSub,
    event: "mousedown",
    toggle: true,
  });

  const hover = useHover(floating.context, {
    enabled: isSub,
    delay: { open: 100, close: 0 },
    handleClose: safePolygon({ blockPointerEvents: true }),
  });

  const role = useRole(floating.context, { role: "menu" });

  const dismiss = useDismiss(floating.context, {
    bubbles: false,
  });

  const listNavigation = useListNavigation(floating.context, {
    listRef: elementsRef,
    activeIndex,
    onNavigate: setActiveIndex,
    nested: isSub,
    loop: true,
    focusItemOnOpen: hasSearch ? false : "auto",
    virtual: hasSearch,
    openOnArrowKeyDown: !isSub,
  });

  const typeahead = useTypeahead(floating.context, {
    listRef: labelsRef,
    activeIndex,
    enabled: open && !hasSearch,
    onMatch: (i) => setActiveIndex(i),
  });

  const interactions = useInteractions([click, hover, role, dismiss, listNavigation, typeahead]);
  const { getReferenceProps, getFloatingProps, getItemProps } = interactions;

  const transitionStatus = useMenuTransitionStatus(open);
  const transformOrigin = useMemo(
    () => computeTransformOrigin(floating.placement),
    [floating.placement],
  );

  const popupId = useId();

  const triggerProps = useMemo(() => getReferenceProps(), [getReferenceProps]);
  const popupProps = useMemo(() => getFloatingProps({ id: popupId }), [getFloatingProps, popupId]);

  // Items emit "menu:close-all" via FloatingTree to dismiss every menu in the chain.
  useEffect(() => {
    if (!tree) return;
    const onCloseAll = () => setOpen(false);
    tree.events.on(TREE_CLOSE_ALL, onCloseAll);
    return () => tree.events.off(TREE_CLOSE_ALL, onCloseAll);
  }, [tree, setOpen]);

  // Reset search + highlight whenever the menu closes.
  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(null);
    }
  }, [open]);

  /* ---------- Computed (dynamic) results ----------
   *
   * When a `computeResults` callback is provided, we run it against the
   * "active" search query — the deepest non-empty `query` in the chain of
   * `this root → its parent → … → the topmost root`. The returned items
   * are registered as ordinary descriptors via the same `registerDescriptor`
   * the static items use, which means:
   *   - results inherit the breadcrumb cascade for free,
   *   - they show up in any ancestor's flat search results, and
   *   - they unmount cleanly when the query clears.
   *
   * The query string is appended to each result's `searchTerms` so the
   * fuzzy matcher always considers it a hit (the result *is* the parsed
   * interpretation of the query — running it through fuzzy match a second
   * time would be redundant).
   */
  const ancestorQueries: string[] = [];
  // Eslint-friendly: walk parents synchronously during render. The chain
  // has bounded depth (< nesting of menus) so this is cheap.
  // biome-ignore lint/style/useConst: written for clarity over micro-perf
  let queryCursor: MenuRootContextValue | null = parent;
  while (queryCursor) {
    ancestorQueries.push(queryCursor.query);
    queryCursor = queryCursor.parent;
  }
  const queriesKey = [query, ...ancestorQueries].join("\0");

  useEffect(() => {
    if (!computeResults) return;
    const allQueries = queriesKey.split("\0");
    const activeQuery = allQueries.find((q) => q.trim() !== "");
    if (!activeQuery) return;

    const results = computeResults(activeQuery);
    if (results.length === 0) return;

    const cleanups = results.map((r) => {
      const fn = registerLatestRef.current;
      if (!fn) return () => {};
      return fn({
        id: r.id,
        displayLabel: r.displayLabel,
        searchTerms: [r.displayLabel, activeQuery, ...(r.searchTerms ?? [])],
        path: [],
        onSelect: r.onSelect,
        kind: r.kind ?? "regular",
        icon: r.icon,
        selected: r.selected,
        disabled: r.disabled,
      });
    });
    return () => cleanups.forEach((c) => c());
  }, [queriesKey, computeResults]);

  const ctx: MenuRootContextValue = useMemo(
    () => ({
      open,
      setOpen,
      activeIndex,
      setActiveIndex,
      elementsRef,
      labelsRef,
      floating,
      interactions,
      triggerProps,
      popupProps,
      getItemProps,
      query,
      setQuery,
      hasSearch,
      setHasSearch,
      popupId,
      isSub,
      subLabel: subLabel ?? null,
      nodeId,
      parent,
      registerDescriptor,
      descriptors,
      transitionStatus,
      transformOrigin,
    }),
    [
      open,
      setOpen,
      activeIndex,
      floating,
      interactions,
      triggerProps,
      popupProps,
      getItemProps,
      query,
      hasSearch,
      popupId,
      isSub,
      subLabel,
      nodeId,
      parent,
      registerDescriptor,
      descriptors,
      transitionStatus,
      transformOrigin,
    ],
  );

  return <MenuRootContext value={ctx}>{children}</MenuRootContext>;
}

export function MenuRoot(props: MenuRootProps) {
  const parentNodeId = useFloatingParentNodeId();
  if (parentNodeId === null) {
    return (
      <FloatingTree>
        <MenuRootInner {...props} />
      </FloatingTree>
    );
  }
  return <MenuRootInner {...props} />;
}

/** Items call this to dismiss the entire menu chain after activation. */
export function useDismissAll() {
  const tree = useFloatingTree();
  return useCallback(() => {
    tree?.events.emit(TREE_CLOSE_ALL);
  }, [tree]);
}
