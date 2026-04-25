import { cn } from "@/lib/cn";

export const menuPositionerClassName = cn("outline-none z-50");

export const menuPopupClassName = cn(
  "bg-base rounded-lg shadow-flyover outline-none origin-(--transform-origin)",
  "transition-[transform,opacity,scale] duration-150 ease-out",
  "data-[starting-style]:opacity-0 data-[starting-style]:scale-[0.98]",
  "data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.98]",
);

export const menuLabelClassName = cn("px-2.5 pt-2 text-sm text-light");

export const menuListClassName = cn("px-1 py-1 space-y-px");

export const menuItemClassName = cn(
  "relative flex items-center gap-1.5 px-1.5 py-[5px] rounded-md outline-none cursor-pointer select-none",
  "before:content-[''] before:absolute before:-inset-x-2 before:-inset-y-1",
  "text-menu-item",
  "data-highlighted:bg-menu-item-hover data-highlighted:text-menu-item-hover",
  "[&_svg:not([class*='text-'])]:text-light",
  "data-highlighted:[&_svg:not([class*='text-'])]:text-inherit",
);

export const menuItemMetaClassName = cn("space-y-[3px]");

export const menuItemTextClassName = cn("font-medium");

export const menuItemDescriptionClassName = cn("text-sm");
