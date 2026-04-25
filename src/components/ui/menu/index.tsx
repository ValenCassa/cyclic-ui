import type { ComponentProps } from "react";
import { Menu as Base } from "@base-ui/react/menu";
import { cn } from "@/lib/cn";

/* ============ Menu.Root ============ */
const MenuRoot = Base.Root;

/* ============ Menu.Trigger ============ */
const MenuTrigger = Base.Trigger;

/* ============ Menu.Portal ============ */
const MenuPortal = Base.Portal;

/* ============ Menu.Group ============ */
const MenuGroup = Base.Group;

/* ============ Menu.Positioner ============ */
type MenuPositionerProps = ComponentProps<typeof Base.Positioner>;
const MenuPositioner = ({ className, sideOffset = 4, ...props }: MenuPositionerProps) => {
  return (
    <Base.Positioner
      sideOffset={sideOffset}
      className={cn("outline-none z-50", className)}
      {...props}
    />
  );
};

/* ============ Menu.Popup ============ */
type MenuPopupProps = ComponentProps<typeof Base.Popup>;
const MenuPopup = ({ className, ...props }: MenuPopupProps) => {
  return (
    <Base.Popup
      className={cn(
        "bg-base rounded-lg shadow-flyover outline-none origin-(--transform-origin)",
        "transition-[transform,opacity,scale] duration-150 ease-out",
        "data-[starting-style]:opacity-0 data-[starting-style]:scale-[0.98]",
        "data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.98]",
        className,
      )}
      {...props}
    />
  );
};

/* ============ Menu.Label ============ */
type MenuLabelProps = ComponentProps<typeof Base.GroupLabel>;
const MenuLabel = ({ className, ...props }: MenuLabelProps) => {
  return (
    <Base.GroupLabel
      className={cn("px-2 pt-2 text-sm text-light", className)}
      {...props}
    />
  );
};

/* ============ Menu.List ============ */
type MenuListProps = ComponentProps<"div">;
const MenuList = ({ className, ...props }: MenuListProps) => {
  return <div className={cn("px-1 py-1 space-y-px", className)} {...props} />;
};

/* ============ Menu.Item ============ */
type MenuItemProps = ComponentProps<typeof Base.Item>;
const MenuItem = ({ className, ...props }: MenuItemProps) => {
  return (
    <Base.Item
      className={cn(
        "relative flex items-center gap-1.5 px-1 py-[5px] rounded-md outline-none cursor-pointer select-none",
        "before:content-[''] before:absolute before:-inset-x-2 before:-inset-y-1",
        "text-button-base",
        "data-highlighted:bg-button-base-hover data-highlighted:text-button-base-hover",
        "[&_svg:not([class*='text-'])]:text-light",
        "data-highlighted:[&_svg:not([class*='text-'])]:text-inherit",
        className,
      )}
      {...props}
    />
  );
};

/* ============ Menu.ItemMeta ============ */
type MenuItemMetaProps = ComponentProps<"div">;
const MenuItemMeta = ({ className, ...props }: MenuItemMetaProps) => {
  return <div className={cn("space-y-[3px]", className)} {...props} />;
};

/* ============ Menu.ItemText ============ */
type MenuItemTextProps = ComponentProps<"div">;
const MenuItemText = ({ className, ...props }: MenuItemTextProps) => {
  return <div className={cn("font-medium", className)} {...props} />;
};

/* ============ Menu.ItemDescription ============ */
type MenuItemDescriptionProps = ComponentProps<"div">;
const MenuItemDescription = ({ className, ...props }: MenuItemDescriptionProps) => {
  return <div className={cn("text-sm", className)} {...props} />;
};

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
  Item: MenuItem,
  ItemMeta: MenuItemMeta,
  ItemText: MenuItemText,
  ItemDescription: MenuItemDescription,
};

export type {
  MenuPositionerProps,
  MenuPopupProps,
  MenuLabelProps,
  MenuListProps,
  MenuItemProps,
  MenuItemMetaProps,
  MenuItemTextProps,
  MenuItemDescriptionProps,
};
