import type { ComponentProps } from "react";
import { Menu as Base } from "@base-ui/react/menu";
import { CaretRightIcon } from "@/components/icons/caret-right-icon";
import { cn } from "@/lib/cn";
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
const MenuRoot = Base.Root;

/* ============ Menu.Trigger ============ */
const MenuTrigger = Base.Trigger;

/* ============ Menu.Portal ============ */
const MenuPortal = Base.Portal;

/* ============ Menu.Group ============ */
const MenuGroup = Base.Group;

/* ============ Menu.SubMenu ============ */
const MenuSubMenu = Base.SubmenuRoot;

/* ============ Menu.Positioner ============ */
type MenuPositionerProps = ComponentProps<typeof Base.Positioner>;
const MenuPositioner = ({ className, sideOffset = 4, ...props }: MenuPositionerProps) => {
  return (
    <Base.Positioner
      sideOffset={sideOffset}
      className={cn(menuPositionerClassName, className)}
      {...props}
    />
  );
};

/* ============ Menu.SubMenuPositioner ============ */
type MenuSubMenuPositionerProps = ComponentProps<typeof Base.Positioner>;
const MenuSubMenuPositioner = ({
  className,
  sideOffset = 8,
  align = "start",
  alignOffset = -4,
  ...props
}: MenuSubMenuPositionerProps) => {
  return (
    <Base.Positioner
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      className={cn(menuPositionerClassName, className)}
      {...props}
    />
  );
};

/* ============ Menu.Popup ============ */
type MenuPopupProps = ComponentProps<typeof Base.Popup>;
const MenuPopup = ({ className, ...props }: MenuPopupProps) => {
  return <Base.Popup className={cn(menuPopupClassName, className)} {...props} />;
};

/* ============ Menu.Label ============ */
type MenuLabelProps = ComponentProps<typeof Base.GroupLabel>;
const MenuLabel = ({ className, ...props }: MenuLabelProps) => {
  return <Base.GroupLabel className={cn(menuLabelClassName, className)} {...props} />;
};

/* ============ Menu.List ============ */
type MenuListProps = ComponentProps<"div">;
const MenuList = ({ className, ...props }: MenuListProps) => {
  return <div className={cn(menuListClassName, className)} {...props} />;
};

/* ============ Menu.Item ============ */
type MenuItemProps = ComponentProps<typeof Base.Item>;
const MenuItem = ({ className, ...props }: MenuItemProps) => {
  return <Base.Item className={cn(menuItemClassName, className)} {...props} />;
};

/* ============ Menu.SubMenuTrigger ============ */
type MenuSubMenuTriggerProps = ComponentProps<typeof Base.SubmenuTrigger>;
const MenuSubMenuTrigger = ({ className, children, ...props }: MenuSubMenuTriggerProps) => {
  return (
    <Base.SubmenuTrigger
      className={cn(
        menuItemClassName,
        "justify-between",
        "data-[popup-open]:bg-menu-item-hover data-[popup-open]:text-menu-item-hover",
        "data-[popup-open]:[&_svg:not([class*='text-'])]:text-inherit",
        className,
      )}
      {...props}
    >
      {children}
      <CaretRightIcon />
    </Base.SubmenuTrigger>
  );
};

/* ============ Menu.ItemMeta ============ */
type MenuItemMetaProps = ComponentProps<"div">;
const MenuItemMeta = ({ className, ...props }: MenuItemMetaProps) => {
  return <div className={cn(menuItemMetaClassName, className)} {...props} />;
};

/* ============ Menu.ItemText ============ */
type MenuItemTextProps = ComponentProps<"div">;
const MenuItemText = ({ className, ...props }: MenuItemTextProps) => {
  return <div className={cn(menuItemTextClassName, className)} {...props} />;
};

/* ============ Menu.ItemDescription ============ */
type MenuItemDescriptionProps = ComponentProps<"div">;
const MenuItemDescription = ({ className, ...props }: MenuItemDescriptionProps) => {
  return <div className={cn(menuItemDescriptionClassName, className)} {...props} />;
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
  SubMenu: MenuSubMenu,
  SubMenuTrigger: MenuSubMenuTrigger,
  SubMenuPositioner: MenuSubMenuPositioner,
};

export type {
  MenuPositionerProps,
  MenuSubMenuPositionerProps,
  MenuPopupProps,
  MenuLabelProps,
  MenuListProps,
  MenuItemProps,
  MenuItemMetaProps,
  MenuItemTextProps,
  MenuItemDescriptionProps,
  MenuSubMenuTriggerProps,
};
