import {
  type ComponentProps,
  type CSSProperties,
  Fragment,
  type ReactElement,
  type ReactNode,
  type Ref,
  cloneElement,
  isValidElement,
  use,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  FloatingList,
  FloatingNode,
  FloatingPortal,
  useFloatingTree,
  useListItem,
} from "@floating-ui/react";
import { mergeProps } from "@react-aria/utils";
import {
  type MenuItemDescriptor,
  MenuCheckboxGroupContext,
  MenuItemContext,
  MenuListContext,
  MenuRadioGroupContext,
  useMenuRootContext,
} from "./context";
import { useDismissAll } from "./root";
import { fuzzyMatchAny } from "./fuzzy";

/* ============================================================
 * `render` prop helper — clone a custom element with merged props.
 * ============================================================ */
function renderEl<E extends keyof React.JSX.IntrinsicElements>(
  defaultTag: E,
  render: ReactElement | undefined,
  props: ComponentProps<E> & { ref?: Ref<unknown> },
) {
  if (render && isValidElement(render)) {
    const renderProps = (render.props ?? {}) as Record<string, unknown>;
    const merged = mergeProps(props as Record<string, unknown>, renderProps);
    return cloneElement(render, {
      ...merged,
      ref: (props as { ref?: Ref<unknown> }).ref,
    } as never);
  }
  const Tag = defaultTag as unknown as React.ElementType;
  return <Tag {...(props as object)} />;
}

/* ============================================================
 * Trigger
 * ============================================================ */
export interface MenuTriggerProps extends Omit<ComponentProps<"button">, "ref"> {
  render?: ReactElement;
}

export function MenuTrigger({ render, ...props }: MenuTriggerProps) {
  const { triggerProps, floating, open } = useMenuRootContext();
  const merged = {
    ...mergeProps(props as Record<string, unknown>, triggerProps),
    ref: floating.refs.setReference as unknown as Ref<unknown>,
    "data-state": open ? "open" : "closed",
    // Mirrors base-ui's trigger state attrs — handy for styling the
    // trigger when its menu is showing without writing a controlled
    // wrapper. Both fire while `open === true`.
    "data-popup-open": open ? "" : undefined,
    "data-pressed": open ? "" : undefined,
    "aria-haspopup": "menu" as const,
    "aria-expanded": open || undefined,
  };
  return renderEl(
    "button",
    render,
    merged as unknown as ComponentProps<"button"> & { ref?: Ref<unknown> },
  );
}

/* ============================================================
 * Portal
 * ============================================================ */
export interface MenuPortalProps {
  children: ReactNode;
  container?: HTMLElement | null;
}
export function MenuPortal({ children, container }: MenuPortalProps) {
  // `FloatingNode` registers this popup with the FloatingTree under its
  // parent. Without it, `safePolygon` can't see descendant popups, and a
  // submenu's safe-area collapses the moment the user moves their mouse
  // out of the parent popup toward a deeper sub.
  const { nodeId } = useMenuRootContext();
  return (
    <FloatingNode id={nodeId}>
      <FloatingPortal root={container ?? undefined}>{children}</FloatingPortal>
    </FloatingNode>
  );
}

/* ============================================================
 * Positioner — applies floating-ui's positioning styles.
 *
 * No visual styling. Consumer applies className/style as needed.
 * When closed, the element stays mounted (so descendant items keep their
 * descriptors registered) but is hidden via the `hidden` attribute.
 * ============================================================ */
export interface MenuPositionerProps extends ComponentProps<"div"> {}

export function MenuPositioner({ style, ...props }: MenuPositionerProps) {
  const { floating, open, transitionStatus } = useMenuRootContext();
  // We always keep the popup mounted so descendant items keep their
  // descriptors registered with every ancestor Root. When closed, we hide
  // the popup with `visibility: hidden` (NOT `display: none`) so the
  // sub-trigger inside still has layout — which is required for
  // floating-ui to compute the popup's position before it ever opens.
  //
  // Importantly, we treat the `ending` transition as still "visible" so the
  // exit animation has time to paint before the popup becomes hidden.
  const visible = open || transitionStatus === "ending";
  const positionStyle: CSSProperties = {
    ...floating.floatingStyles,
    visibility: visible ? undefined : "hidden",
    pointerEvents: open ? undefined : "none",
    ...style,
  };
  return (
    <div
      ref={floating.refs.setFloating}
      style={positionStyle}
      data-state={open ? "open" : "closed"}
      aria-hidden={!open || undefined}
      {...props}
    />
  );
}

/* ============================================================
 * Popup — applies popupProps + provides FloatingList for item registration.
 * ============================================================ */
export interface MenuPopupProps extends ComponentProps<"div"> {}

export function MenuPopup({ children, style, ...props }: MenuPopupProps) {
  const { popupProps, open, transitionStatus, transformOrigin, isSub } = useMenuRootContext();
  const merged = mergeProps(props as Record<string, unknown>, popupProps, {
    "data-state": open ? "open" : "closed",
    // Mirrors base-ui's animation hooks. Consumers can target these in CSS:
    //   data-[starting-style]:opacity-0 data-[starting-style]:scale-95
    //   data-[ending-style]:opacity-0 data-[ending-style]:scale-95
    // and use `transform-origin: var(--transform-origin)` to scale from the
    // anchored edge of the popup.
    "data-starting-style": transitionStatus === "starting" ? "" : undefined,
    "data-ending-style": transitionStatus === "ending" ? "" : undefined,
    style: {
      ["--transform-origin" as string]: transformOrigin,
      // While in the `starting` state, suppress transitions so the starting
      // styles (opacity:0, scale:…) apply instantly. The next frame clears
      // `data-starting-style`, which is when the CSS transition actually
      // runs from the starting state to the open state. Mirrors base-ui's
      // `getDisabledMountTransitionStyles`.
      ...(transitionStatus === "starting" ? { transition: "none" } : null),
      ...style,
    },
    // Stop ArrowLeft / Escape from bubbling out of a sub popup. React
    // events bubble through the React tree (not the DOM tree) so without
    // this, a single ArrowLeft inside the deepest sub would also reach
    // every ancestor sub's `useListNavigation`, closing the whole chain.
    onKeyDown: isSub
      ? (event: React.KeyboardEvent) => {
          if (event.key === "ArrowLeft" || event.key === "Escape") {
            event.stopPropagation();
          }
        }
      : undefined,
  });

  return <div {...merged}>{children}</div>;
}

/* ============================================================
 * List
 *
 * Hosts the user's static items. While the popup is being searched, the
 * list keeps its children mounted (so each item's `useEffect` keeps its
 * descriptor registered) but hides them and pushes them into a sandbox
 * FloatingList that nobody navigates. Search results are no longer
 * rendered here — place a `<MenuPrimitive.SearchResults>` next to the
 * list to opt into flat-result rendering.
 * ============================================================ */
export interface MenuListProps extends ComponentProps<"div"> {
  children?: ReactNode;
}

export function MenuList({ children, ...props }: MenuListProps) {
  const { query, elementsRef, labelsRef } = useMenuRootContext();
  const isSearching = query.trim().length > 0;

  const shadowElementsRef = useRef<Array<HTMLElement | null>>([]);
  const shadowLabelsRef = useRef<Array<string | null>>([]);

  const childrenCtx = useMemo(() => ({ inShadow: isSearching }), [isSearching]);

  // When searching we hide the *whole* list — including its className/padding
  // — instead of just the inner content. Otherwise the list contributes an
  // empty padded container next to `Menu.SearchResults` and the popup looks
  // bottom-heavy. Items still mount inside (it's `display: none`, not
  // unmount) so descriptor registration is preserved.
  return (
    <div role="none" hidden={isSearching} {...props}>
      <MenuListContext value={childrenCtx}>
        <FloatingList
          elementsRef={isSearching ? shadowElementsRef : elementsRef}
          labelsRef={isSearching ? shadowLabelsRef : labelsRef}
        >
          {children}
        </FloatingList>
      </MenuListContext>
    </div>
  );
}

/* ============================================================
 * SearchResults — render-prop container for flat fuzzy results.
 *
 * When the popup's `query` is non-empty, fuzzy-matches every registered
 * descriptor (own static items + descendants forwarded via Subs + items
 * produced by `computeResults`), sorts by score (alphabetic tiebreak),
 * and calls `children(descriptor)` once per match. Renders nothing when
 * the query is empty.
 *
 * Each rendered result MUST be wrapped in a `<MenuPrimitive.SearchResult
 * descriptor={d}>` — that's what registers it with the composite list,
 * wires up activation, and applies the data-highlighted / data-selected
 * attributes.
 * ============================================================ */
export interface MenuSearchResultsProps extends Omit<ComponentProps<"div">, "children"> {
  children: (descriptor: MenuItemDescriptor) => ReactNode;
}

export function MenuSearchResults({ children, ...props }: MenuSearchResultsProps) {
  const root = useMenuRootContext();
  const isSearching = root.query.trim().length > 0;

  const matches = useMemo<MenuItemDescriptor[]>(() => {
    if (!isSearching) return [];
    type Scored = { d: MenuItemDescriptor; score: number };
    const scored: Scored[] = root.descriptors
      .map((d) => ({ d, score: fuzzyMatchAny(root.query, d.searchTerms) }))
      .filter((x): x is Scored => x.score !== null);
    // Closest match first; ties break alphabetically by display label.
    scored.sort((a, b) => b.score - a.score || a.d.displayLabel.localeCompare(b.d.displayLabel));
    return scored.map((x) => x.d);
  }, [root.descriptors, root.query, isSearching]);

  if (!isSearching || matches.length === 0) return null;

  return (
    <div role="none" {...props}>
      <FloatingList elementsRef={root.elementsRef} labelsRef={root.labelsRef}>
        {matches.map((d) => (
          <Fragment key={d.id}>{children(d)}</Fragment>
        ))}
      </FloatingList>
    </div>
  );
}

/* ============================================================
 * SearchResult — per-result wrapper.
 *
 * Drop-in equivalent of `<MenuPrimitive.Item>` but driven by a descriptor
 * instead of registering its own. Compose freely inside it (with
 * `<MenuPrimitive.ItemIcon>`, `<MenuPrimitive.ItemText>`, breadcrumbs, …).
 *
 * Activation calls `descriptor.onSelect()` and dismisses the menu chain
 * unless `descriptor.kind === "checkbox"` (multi-select stays open).
 * ============================================================ */
export interface MenuSearchResultProps extends Omit<ComponentProps<"div">, "onClick"> {
  descriptor: MenuItemDescriptor;
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}

export function MenuSearchResult({
  descriptor,
  children,
  onClick,
  ...props
}: MenuSearchResultProps) {
  const root = useMenuRootContext();
  const dismissAll = useDismissAll();
  const item = useListItem({ label: descriptor.displayLabel });
  const isActive = root.activeIndex === item.index;

  const select = useCallback(() => {
    if (descriptor.disabled) return;
    descriptor.onSelect();
    if (descriptor.kind !== "checkbox") dismissAll();
  }, [descriptor, dismissAll]);

  const elementProps = root.getItemProps({
    onClick: (event: React.MouseEvent<HTMLDivElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      select();
    },
    onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.defaultPrevented) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        select();
      }
    },
  });

  return (
    <div
      ref={item.ref}
      role="menuitem"
      tabIndex={isActive ? 0 : -1}
      aria-disabled={descriptor.disabled || undefined}
      data-disabled={descriptor.disabled ? "" : undefined}
      data-highlighted={isActive ? "" : undefined}
      data-selected={descriptor.selected ? "" : undefined}
      {...mergeProps(props as Record<string, unknown>, elementProps)}
    >
      {children}
    </div>
  );
}

/* ============================================================
 * Item — regular menu item (no styling, just behavior + data attrs).
 * ============================================================ */
export interface MenuItemProps extends Omit<ComponentProps<"div">, "onSelect"> {
  /** Called on activation. */
  onSelect?: () => void;
  /**
   * Extra terms the fuzzy matcher tries against the user's query. The
   * Item's display label (from `<Menu.ItemText>`) is automatically included
   * as a search term.
   */
  searchKeywords?: string[];
  disabled?: boolean;
  /** Close the entire menu chain on activation (default true). */
  closeOnSelect?: boolean;
}

export function MenuItem({
  onSelect,
  onClick,
  disabled,
  closeOnSelect = true,
  searchKeywords,
  children,
  ...props
}: MenuItemProps) {
  const root = useMenuRootContext();
  const { inShadow } = use(MenuListContext);
  const dismissAll = useDismissAll();
  const id = useId();
  const item = useListItem();
  // When this item is in the shadow list (search mode), its index is in a
  // separate FloatingList that the root's listNavigation doesn't read, so
  // it should never appear active.
  const isActive = !inShadow && root.activeIndex === item.index;

  const [displayLabel, setDisplayLabel] = useState("");
  const [icon, setIcon] = useState<ReactNode>(null);
  const itemCtx = useMemo(() => ({ setDisplayLabel, setIcon }), []);

  const select = useCallback(() => {
    if (disabled) return;
    onSelect?.();
    if (closeOnSelect) dismissAll();
  }, [disabled, onSelect, closeOnSelect, dismissAll]);

  // Stabilize searchKeywords identity (a fresh array literal each render
  // would otherwise re-trigger registration).
  const searchKeywordsKey = useMemo(() => (searchKeywords ?? []).join("\0"), [searchKeywords]);
  // Latest onSelect via ref so changing it doesn't re-register.
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  // Only depend on the stable register fn, NOT the entire root context
  // (which changes whenever any descriptor registers).
  const register = root.registerDescriptor;

  useEffect(() => {
    if (disabled) return;
    if (!displayLabel && searchKeywordsKey === "") return;
    const keywords = searchKeywordsKey === "" ? [] : searchKeywordsKey.split("\0");
    const terms = [displayLabel, ...keywords].filter((t) => t.length > 0);
    return register({
      id,
      displayLabel,
      searchTerms: terms,
      path: [],
      onSelect: () => onSelectRef.current?.(),
      kind: "regular",
      icon,
    });
  }, [id, displayLabel, searchKeywordsKey, disabled, register, icon]);

  const elementProps = root.getItemProps({
    onClick: (event: React.MouseEvent<HTMLDivElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      select();
    },
    // <div role="menuitem"> doesn't natively activate on Enter/Space the way
    // a <button> does, so we wire it up explicitly.
    onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.defaultPrevented) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        select();
      }
    },
  });

  return (
    <MenuItemContext value={itemCtx}>
      <div
        ref={item.ref}
        role="menuitem"
        id={id}
        tabIndex={isActive ? 0 : -1}
        aria-disabled={disabled || undefined}
        data-disabled={disabled ? "" : undefined}
        data-highlighted={isActive ? "" : undefined}
        {...mergeProps(props as Record<string, unknown>, elementProps)}
      >
        {children}
      </div>
    </MenuItemContext>
  );
}

/* ============================================================
 * ItemText — renders text AND publishes it to the enclosing item
 * so the parent uses it as the descriptor's display label & primary
 * search term.
 * ============================================================ */
export interface MenuItemTextProps extends Omit<ComponentProps<"span">, "children"> {
  children: string;
}

export function MenuItemText({ children, ...props }: MenuItemTextProps) {
  const ctx = use(MenuItemContext);
  useEffect(() => {
    ctx?.setDisplayLabel(children);
  }, [ctx, children]);
  return <span {...props}>{children}</span>;
}

/* ============================================================
 * ItemIcon — renders an icon AND publishes the same node to the
 * enclosing item, so flat-search renderers can show it alongside the
 * label. Like ItemText, the publish is the value of `children`.
 * ============================================================ */
export interface MenuItemIconProps extends ComponentProps<"span"> {
  children: ReactNode;
}

export function MenuItemIcon({ children, ...props }: MenuItemIconProps) {
  const ctx = use(MenuItemContext);
  useEffect(() => {
    ctx?.setIcon(children);
    return () => ctx?.setIcon(null);
  }, [ctx, children]);
  return (
    <span aria-hidden {...props}>
      {children}
    </span>
  );
}

/* ============================================================
 * Group + GroupLabel + Separator — semantic only, no styling.
 * ============================================================ */
export interface MenuGroupProps extends ComponentProps<"div"> {}
export function MenuGroup(props: MenuGroupProps) {
  return <div role="group" {...props} />;
}

export interface MenuGroupLabelProps extends ComponentProps<"div"> {}
export function MenuGroupLabel(props: MenuGroupLabelProps) {
  return <div role="presentation" {...props} />;
}

export interface MenuSeparatorProps extends ComponentProps<"div"> {}
export function MenuSeparator(props: MenuSeparatorProps) {
  return <div role="separator" {...props} />;
}

/**
 * Walks the FloatingTree under `ancestorId` to see if any descendant
 * popup is currently open. Used by MenuSearch to avoid stealing focus
 * back to its own input when a deeper sub-popup is still active.
 */
function hasOpenDescendant(
  tree: ReturnType<typeof useFloatingTree>,
  ancestorId: string | undefined,
): boolean {
  if (!tree || !ancestorId) return false;
  const nodes = tree.nodesRef.current;
  const check = (parentId: string): boolean =>
    nodes.some(
      (n) =>
        n.parentId === parentId &&
        ((n.context as { open?: boolean } | undefined)?.open === true || check(n.id ?? "")),
    );
  return check(ancestorId);
}

/* ============================================================
 * Search — input wired to the popup's `query`.
 *
 * Renders a bare `<input>`. Wrap it / add icons in your own component.
 * While mounted, the parent Root switches to virtual focus so the input
 * keeps keyboard focus and items use aria-activedescendant.
 * ============================================================ */
export interface MenuSearchProps extends Omit<ComponentProps<"input">, "value" | "onChange"> {}

export function MenuSearch({ onKeyDown, ...props }: MenuSearchProps) {
  const root = useMenuRootContext();
  const tree = useFloatingTree();

  useEffect(() => {
    root.setHasSearch(true);
    return () => root.setHasSearch(false);
  }, [root]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    if (root.open) {
      queueMicrotask(() => inputRef.current?.focus());
    }
  }, [root.open]);

  // While the popup is open, the search input owns focus. There are three
  // ways focus can drift away that we want to reclaim:
  //   - Keyboard: the user navigates into a submenu and back; closing the
  //     submenu hands DOM focus back to its trigger inside this popup.
  //   - Mouse: the user hovers a sub-popup and then mouses back over this
  //     popup — focus is still on whatever it was, not on this input.
  //   - Focus dropped to <body>: closing a submenu can leave focus on
  //     nothing if the trigger never had real focus to begin with.
  const positionerRef = root.floating.refs.floating;
  useEffect(() => {
    if (!root.open) return;
    const positioner = positionerRef.current;
    const input = inputRef.current;
    if (!positioner || !input) return;

    const refocus = () => {
      if (document.activeElement === input) return;
      input.focus();
    };

    const onFocusIn = (event: FocusEvent) => {
      if (event.target === input) return;
      if (!(event.target instanceof Node) || !positioner.contains(event.target)) return;
      refocus();
    };
    // mouseenter fires once when the pointer first enters the popup region
    // (it doesn't bubble, so we attach it directly to the positioner).
    const onMouseEnter = () => refocus();
    // Whenever focus leaves anything (could be input → submenu item, or a
    // submenu item → nothing on close), peek at where it landed. If it
    // dropped to <body> (i.e. no element wanted it) while our popup is
    // still open, pull it back to the input so the user's next keystroke
    // actually reaches the menu.
    //
    // We listen on the document so we catch the second drop after the
    // submenu closes, not just the first blur of our input.
    const onDocumentFocusOut = () => {
      // When a popup that owns focus becomes `visibility: hidden`, the
      // browser shifts focus to <body> *after* the focusout event. We
      // need to wait long enough for that to settle. Use rAF + an extra
      // task tick — observed empirically to be the shortest reliable wait.
      requestAnimationFrame(() => {
        setTimeout(() => {
          if (!root.open) return;
          // When several popups in the chain are open at once, every one
          // of them races to grab focus on a body-blur. Only the
          // *innermost* open popup should win — otherwise closing a deep
          // sub bounces focus all the way up to the root instead of
          // staying at its immediate parent.
          if (hasOpenDescendant(tree, root.nodeId)) return;
          const af = document.activeElement;
          if (af === null || af === document.body) input.focus();
        }, 0);
      });
    };

    positioner.addEventListener("focusin", onFocusIn);
    positioner.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("focusout", onDocumentFocusOut);
    return () => {
      positioner.removeEventListener("focusin", onFocusIn);
      positioner.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("focusout", onDocumentFocusOut);
    };
  }, [root.open, positionerRef]);

  // `data-dirty` is sticky for the lifetime of one open/close cycle: it
  // appears the first time the user types anything, and stays present even
  // if they later clear the input. It resets when the popup closes. Styled
  // wrappers use this to reveal a search field that starts hidden:
  //   className="not-data-dirty:sr-only"
  // (Without the stickiness, clearing the field would re-hide it mid-flow,
  // which feels broken.)
  const [dirty, setDirty] = useState(false);
  useEffect(() => {
    if (root.query.length > 0 && !dirty) setDirty(true);
  }, [root.query, dirty]);
  useEffect(() => {
    if (!root.open) setDirty(false);
  }, [root.open]);

  return (
    <input
      ref={inputRef}
      type="text"
      role="combobox"
      aria-controls={root.popupId}
      aria-expanded={root.open}
      aria-autocomplete="list"
      value={root.query}
      data-dirty={dirty ? "" : undefined}
      onChange={(e) => {
        root.setQuery(e.target.value);
        root.setActiveIndex(0);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        const activeEl =
          root.activeIndex !== null ? root.elementsRef.current[root.activeIndex] : null;

        // Enter on the input activates the highlighted item (regular item,
        // radio item, checkbox item, or a sub-trigger which opens its sub).
        if (event.key === "Enter" && activeEl) {
          event.preventDefault();
          activeEl.click();
          return;
        }

        // ArrowRight on the input opens the highlighted submenu, mirroring
        // the behaviour you'd get if the sub-trigger had real DOM focus.
        // (Direction-agnostic — sub.tsx already picks the arrow that points
        // at the sub's resolved side, so this only matches when the active
        // item is actually a sub-trigger that opens to the right.)
        if (event.key === "ArrowRight" && activeEl?.getAttribute("aria-haspopup") === "menu") {
          event.preventDefault();
          activeEl.click();
        }
      }}
      {...props}
    />
  );
}

/* ============================================================
 * Empty — renders only when search is active and there are no matches.
 * ============================================================ */
export interface MenuEmptyProps extends ComponentProps<"div"> {}
export function MenuEmpty({ children, ...props }: MenuEmptyProps) {
  const root = useMenuRootContext();
  const q = root.query.trim();
  const isSearching = q.length > 0;
  const hasMatches = useMemo(() => {
    if (!isSearching) return true;
    return root.descriptors.some((d) => fuzzyMatchAny(q, d.searchTerms) !== null);
  }, [isSearching, root.descriptors, q]);

  if (!isSearching || hasMatches) return null;
  return <div {...props}>{children}</div>;
}

/* ============================================================
 * Internal hooks for select.tsx
 * ============================================================ */
export function useRadioGroup() {
  return use(MenuRadioGroupContext);
}
export function useCheckboxGroup() {
  return use(MenuCheckboxGroupContext);
}
