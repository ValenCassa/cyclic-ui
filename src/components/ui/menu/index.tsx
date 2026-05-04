import type { ComponentProps } from "react";
import { CaretRightIcon } from "@/components/icons/caret-right-icon";
import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";
import { cn } from "@/lib/cn";
import { type MenuItemDescriptor, MenuPrimitive } from "../menu-primitive";
import {
  menuItemClassName,
  menuItemDescriptionClassName,
  menuItemMetaClassName,
  menuItemTextClassName,
  menuLabelClassName,
  menuListClassName,
  menuPopupClassName,
  menuPositionerClassName,
} from "../_shared/menu";

/* ============ Menu.Root ============ */
const MenuRoot = MenuPrimitive.Root;

/* ============ Menu.Trigger ============ */
const MenuTrigger = MenuPrimitive.Trigger;

/* ============ Menu.Portal ============ */
const MenuPortal = MenuPrimitive.Portal;

/* ============ Menu.Positioner ============ */
type MenuPositionerProps = ComponentProps<typeof MenuPrimitive.Positioner>;
const MenuPositioner = ({ className, ...props }: MenuPositionerProps) => (
  <MenuPrimitive.Positioner className={cn(menuPositionerClassName, className)} {...props} />
);

/* ============ Menu.Popup ============ */
type MenuPopupProps = ComponentProps<typeof MenuPrimitive.Popup>;
const MenuPopup = ({ className, ...props }: MenuPopupProps) => (
  <MenuPrimitive.Popup className={cn(menuPopupClassName, className)} {...props} />
);

/* ============ Menu.Group ============ */
const MenuGroup = MenuPrimitive.Group;

/* ============ Menu.Label ============ */
type MenuLabelProps = ComponentProps<typeof MenuPrimitive.GroupLabel>;
const MenuLabel = ({ className, ...props }: MenuLabelProps) => (
  <MenuPrimitive.GroupLabel className={cn(menuLabelClassName, className)} {...props} />
);

/* ============ Menu.List ============ */
type MenuListProps = ComponentProps<typeof MenuPrimitive.List>;
const MenuList = ({ className, ...props }: MenuListProps) => (
  <MenuPrimitive.List className={cn(menuListClassName, className)} {...props} />
);

/* ============ Menu.SearchResults / SearchResult / SearchResultPath ============
 *
 * Drop a `<Menu.SearchResults />` next to your `<Menu.List>` and you get
 * the same flat-results behaviour as before. Want to compose the result
 * yourself? Pass a render-prop:
 *
 *   <Menu.SearchResults>
 *     {(d) => (
 *       <Menu.SearchResult descriptor={d}>
 *         {d.icon && <Menu.ItemIcon>{d.icon}</Menu.ItemIcon>}
 *         {d.path.length > 0 && <Menu.SearchResultPath path={d.path} />}
 *         <Menu.ItemText>{d.displayLabel}</Menu.ItemText>
 *       </Menu.SearchResult>
 *     )}
 *   </Menu.SearchResults>
 * ============================================================ */

type MenuSearchResultsProps = Omit<
  ComponentProps<typeof MenuPrimitive.SearchResults>,
  "children"
> & {
  children?: (descriptor: MenuItemDescriptor) => React.ReactNode;
};

const MenuSearchResults = ({ className, children, ...props }: MenuSearchResultsProps) => (
  <MenuPrimitive.SearchResults className={cn(menuListClassName, className)} {...props}>
    {children ?? defaultSearchResult}
  </MenuPrimitive.SearchResults>
);

function defaultSearchResult(descriptor: MenuItemDescriptor) {
  return (
    <MenuSearchResult descriptor={descriptor}>
      {descriptor.icon ? <MenuItemIcon>{descriptor.icon}</MenuItemIcon> : null}
      {descriptor.path.length > 0 ? <MenuSearchResultPath path={descriptor.path} /> : null}
      <MenuItemText>{descriptor.displayLabel}</MenuItemText>
    </MenuSearchResult>
  );
}

type MenuSearchResultProps = ComponentProps<typeof MenuPrimitive.SearchResult>;
const MenuSearchResult = ({ className, ...props }: MenuSearchResultProps) => (
  <MenuPrimitive.SearchResult className={cn(menuItemClassName, className)} {...props} />
);

interface MenuSearchResultPathProps extends ComponentProps<"span"> {
  path: string[];
}
const MenuSearchResultPath = ({ path, className, ...props }: MenuSearchResultPathProps) => (
  <span
    className={cn("inline-flex items-center gap-1.5", className)}
    {...props}
  >
    <span className={cn(menuItemTextClassName, "text-light truncate")}>{path.join(" › ")}</span>
    {/* Chevron SVG is 14×14 but its visible glyph is ~4px wide. Negative
        horizontal margin pulls the surrounding text closer without
        shrinking the icon itself. */}
    <ChevronRightIcon className="-mx-0.5" />
  </span>
);

/* ============ Menu.Separator ============ */
type MenuSeparatorProps = ComponentProps<typeof MenuPrimitive.Separator>;
const MenuSeparator = ({ className, ...props }: MenuSeparatorProps) => (
  <MenuPrimitive.Separator
    className={cn("my-1 h-px bg-[color-mix(in_srgb,currentColor_8%,transparent)]", className)}
    {...props}
  />
);

/* ============ Menu.Item ============ */
type MenuItemProps = ComponentProps<typeof MenuPrimitive.Item>;
const MenuItem = ({ className, ...props }: MenuItemProps) => (
  <MenuPrimitive.Item className={cn(menuItemClassName, className)} {...props} />
);

/* ============ Menu.ItemMeta ============ */
type MenuItemMetaProps = ComponentProps<"div">;
const MenuItemMeta = ({ className, ...props }: MenuItemMetaProps) => (
  <div className={cn(menuItemMetaClassName, className)} {...props} />
);

/* ============ Menu.ItemText ============ */
type MenuItemTextProps = ComponentProps<typeof MenuPrimitive.ItemText>;
const MenuItemText = ({ className, ...props }: MenuItemTextProps) => (
  <MenuPrimitive.ItemText className={cn(menuItemTextClassName, className)} {...props} />
);

/* ============ Menu.ItemIcon ============ */
type MenuItemIconProps = ComponentProps<typeof MenuPrimitive.ItemIcon>;
const MenuItemIcon = (props: MenuItemIconProps) => <MenuPrimitive.ItemIcon {...props} />;

/* ============ Menu.ItemDescription ============ */
type MenuItemDescriptionProps = ComponentProps<"div">;
const MenuItemDescription = ({ className, ...props }: MenuItemDescriptionProps) => (
  <div className={cn(menuItemDescriptionClassName, className)} {...props} />
);

/* ============ Menu.Search ============ */
type MenuSearchProps = ComponentProps<typeof MenuPrimitive.Search> & {
  /**
   * - `"visible"` (default): the input is always shown above the menu items.
   * - `"hidden"`: the input is visually hidden (still focused, still capturing
   *   keystrokes via `sr-only`). It reveals itself the moment the user types
   *   the first character — driven by `data-dirty` from the primitive.
   */
  visibility?: "visible" | "hidden";
};
const MenuSearch = ({
  className,
  placeholder = "Search…",
  visibility = "visible",
  ...props
}: MenuSearchProps) => (
  <MenuPrimitive.Search
    placeholder={placeholder}
    className={cn(
      "block w-full px-2.5 py-2 bg-transparent outline-none text-base placeholder:text-light",
      "border-b border-[color-mix(in_srgb,currentColor_8%,transparent)]",
      // When the consumer asks for a hidden-until-typed search, fold the
      // input into `sr-only` until the primitive flips `data-dirty` on.
      { "not-data-dirty:sr-only not-data-dirty:border-0": visibility === "hidden" },
      className,
    )}
    {...props}
  />
);

/* ============ Menu.Empty ============ */
type MenuEmptyProps = ComponentProps<typeof MenuPrimitive.Empty>;
const MenuEmpty = ({ className, children = "No results", ...props }: MenuEmptyProps) => (
  <MenuPrimitive.Empty
    className={cn("px-3 py-4 text-sm text-light text-center", className)}
    {...props}
  >
    {children}
  </MenuPrimitive.Empty>
);

/* ============ Menu.RadioGroup / RadioItem ============ */
const MenuRadioGroup = MenuPrimitive.RadioGroup;

type MenuRadioItemProps = ComponentProps<typeof MenuPrimitive.RadioItem>;
const MenuRadioItem = ({ className, children, ...props }: MenuRadioItemProps) => (
  <MenuPrimitive.RadioItem
    className={cn(menuItemClassName, "justify-between", className)}
    {...props}
  >
    <span className="flex-1">{children}</span>
    <span
      aria-hidden
      className={cn(
        "w-3.5 inline-flex justify-center text-light text-sm",
        "[[data-selected]_&]:opacity-100 opacity-0",
      )}
    >
      ✓
    </span>
  </MenuPrimitive.RadioItem>
);

/* ============ Menu.CheckboxGroup / CheckboxItem ============ */
const MenuCheckboxGroup = MenuPrimitive.CheckboxGroup;

type MenuCheckboxItemProps = ComponentProps<typeof MenuPrimitive.CheckboxItem>;
const MenuCheckboxItem = ({ className, children, ...props }: MenuCheckboxItemProps) => (
  <MenuPrimitive.CheckboxItem
    className={cn(menuItemClassName, "justify-between", className)}
    {...props}
  >
    <span className="flex-1">{children}</span>
    <span
      aria-hidden
      className={cn(
        "w-3.5 inline-flex justify-center text-light text-sm",
        "[[data-selected]_&]:opacity-100 opacity-0",
      )}
    >
      ✓
    </span>
  </MenuPrimitive.CheckboxItem>
);

/* ============ Menu.Sub / SubTrigger ============ */
const MenuSub = MenuPrimitive.Sub;

type MenuSubTriggerProps = ComponentProps<typeof MenuPrimitive.SubTrigger>;
const MenuSubTrigger = ({ className, children, ...props }: MenuSubTriggerProps) => (
  <MenuPrimitive.SubTrigger
    className={cn(
      menuItemClassName,
      "justify-between",
      "data-[popup-open]:bg-menu-item-hover data-[popup-open]:text-menu-item-hover",
      "data-[popup-open]:[&_svg:not([class*='text-'])]:text-inherit",
      className,
    )}
    {...props}
  >
    <span className="flex flex-1 items-center gap-1.5 min-w-0">{children}</span>
    <CaretRightIcon />
  </MenuPrimitive.SubTrigger>
);

/* ============ Exports ============ */
export const Menu = {
  Root: MenuRoot,
  Trigger: MenuTrigger,
  Portal: MenuPortal,
  Positioner: MenuPositioner,
  Popup: MenuPopup,
  Group: MenuGroup,
  Label: MenuLabel,
  List: MenuList,
  Separator: MenuSeparator,
  Item: MenuItem,
  ItemMeta: MenuItemMeta,
  ItemText: MenuItemText,
  ItemIcon: MenuItemIcon,
  ItemDescription: MenuItemDescription,
  Search: MenuSearch,
  SearchResults: MenuSearchResults,
  SearchResult: MenuSearchResult,
  SearchResultPath: MenuSearchResultPath,
  Empty: MenuEmpty,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  CheckboxGroup: MenuCheckboxGroup,
  CheckboxItem: MenuCheckboxItem,
  Sub: MenuSub,
  SubTrigger: MenuSubTrigger,
};

export type {
  MenuPositionerProps,
  MenuPopupProps,
  MenuLabelProps,
  MenuListProps,
  MenuSeparatorProps,
  MenuItemProps,
  MenuItemMetaProps,
  MenuItemTextProps,
  MenuItemDescriptionProps,
  MenuSearchProps,
  MenuEmptyProps,
  MenuRadioItemProps,
  MenuCheckboxItemProps,
  MenuSubTriggerProps,
};
