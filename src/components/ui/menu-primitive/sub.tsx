import { type ComponentProps, type ReactNode, use, useId } from "react";
import { useListItem, useMergeRefs } from "@floating-ui/react";
import { mergeProps } from "@react-aria/utils";
import { MenuListContext, useMenuRootContext } from "./context";
import { MenuRoot } from "./root";

/* ============================================================
 * Sub — wraps a nested MenuRoot with isSub=true.
 *
 * Children are typically:
 *   <MenuPrimitive.SubTrigger>...</MenuPrimitive.SubTrigger>
 *   <MenuPrimitive.Portal>
 *     <MenuPrimitive.Positioner>
 *       <MenuPrimitive.Popup>... sub items ...</MenuPrimitive.Popup>
 *     </MenuPrimitive.Positioner>
 *   </MenuPrimitive.Portal>
 *
 * `label` is required: it's the breadcrumb segment used when an ancestor's
 * search surfaces a descendant of this sub.
 * ============================================================ */
export interface MenuSubProps {
  children: ReactNode;
  label: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /**
   * Compute dynamic search results scoped to this sub. See
   * `MenuRootProps.computeResults`.
   */
  computeResults?: ComponentProps<typeof MenuRoot>["computeResults"];
}

export function MenuSub({
  children,
  label,
  open,
  defaultOpen,
  onOpenChange,
  computeResults,
}: MenuSubProps) {
  return (
    <MenuRoot
      isSub
      subLabel={label}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      computeResults={computeResults}
    >
      {children}
    </MenuRoot>
  );
}

/* ============================================================
 * SubTrigger
 *
 * Lives inside the parent popup as a list item, but acts as the trigger
 * (reference) for the sub's own floating popup. Wires:
 *   - parent's `useListItem` for keyboard nav within the parent popup
 *   - parent's `getItemProps` for parent's interactions
 *   - sub's `floating.refs.setReference` for sub-popup positioning
 *   - sub's `triggerProps` for hover-open with safe polygon
 *
 * No styling — exposes:
 *   data-highlighted="" when keyboard-focused in the parent
 *   data-popup-open="" when the sub is open
 *   data-disabled="" when disabled
 * ============================================================ */
export interface MenuSubTriggerProps extends ComponentProps<"div"> {
  disabled?: boolean;
}

export function MenuSubTrigger({
  children,
  disabled,
  onClick,
  onKeyDown,
  ...props
}: MenuSubTriggerProps) {
  const sub = useMenuRootContext();
  if (!sub.isSub) {
    throw new Error("<MenuPrimitive.SubTrigger> must be inside <MenuPrimitive.Sub>");
  }
  const parent = sub.parent;
  if (!parent) {
    throw new Error("<MenuPrimitive.SubTrigger> requires a parent <MenuPrimitive.Root>");
  }
  const id = useId();
  const item = useListItem({ label: sub.subLabel ?? "" });
  // SubTrigger lives inside the parent popup's list context; while the
  // parent is searching, this trigger lands in the shadow list and must
  // not look active.
  const { inShadow } = use(MenuListContext);
  const isActive = !inShadow && parent.activeIndex === item.index;

  const setRef = useMergeRefs([item.ref, sub.floating.refs.setReference]);

  // Pick the arrow key that points toward the submenu's resolved side.
  // The sub usually opens on the right (`right-start`), but flips to `left-*`
  // if it would overflow on the right; we honour whichever side floating-ui
  // settled on so keyboard users always press the "intuitive" arrow.
  const subSide = sub.floating.placement.split("-")[0]; // "right" | "left" | …
  const openKey =
    subSide === "left"
      ? "ArrowLeft"
      : subSide === "top"
        ? "ArrowUp"
        : subSide === "bottom"
          ? "ArrowDown"
          : "ArrowRight";

  const interactions = parent.getItemProps({
    onClick: (event: React.MouseEvent<HTMLDivElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      sub.setOpen(true);
      // `event.detail === 0` means the click was synthesized from a
      // keyboard activation (Enter/Space on a focused button, or our
      // own ArrowRight forwarding from `Menu.Search`). In that case
      // pre-highlight the first item so keyboard users land on something.
      if (event.detail === 0) sub.setActiveIndex(0);
    },
    onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented) return;
      if (event.key === openKey || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        // stop the parent from also reacting (e.g. typeahead for " ")
        event.stopPropagation();
        sub.setOpen(true);
        // Highlight the first item so keyboard users land on something.
        // floating-ui's `focusItemOnOpen="auto"` doesn't always fire for
        // submenus opened via the parent's arrow key; setting the active
        // index explicitly makes the behaviour deterministic.
        sub.setActiveIndex(0);
      }
    },
  });

  return (
    <div
      ref={setRef}
      role="menuitem"
      id={id}
      tabIndex={isActive ? 0 : -1}
      aria-haspopup="menu"
      aria-expanded={sub.open || undefined}
      aria-disabled={disabled || undefined}
      data-disabled={disabled ? "" : undefined}
      data-highlighted={isActive ? "" : undefined}
      data-popup-open={sub.open ? "" : undefined}
      {...mergeProps(props as Record<string, unknown>, interactions, sub.triggerProps)}
    >
      {children}
    </div>
  );
}
