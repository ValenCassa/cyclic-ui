import type { ComponentProps } from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import { cn } from "@/lib/cn";
import { Button, type ButtonRootProps } from "@/components/ui/button";
import { CaretDownIcon } from "@/components/icons/caret-down-icon";

/* ============ AppSidebar.Root ============ */
type AppSidebarRootProps = ComponentProps<"aside">;
const AppSidebarRoot = ({ className, ...props }: AppSidebarRootProps) => {
  return <aside className={cn("py-2 w-[220px] h-full", className)} {...props} />;
};

/* ============ AppSidebar.Viewport ============ */
type AppSidebarViewportProps = ComponentProps<"div">;
const AppSidebarViewport = ({ className, ...props }: AppSidebarViewportProps) => {
  return <div className={cn("w-full h-full", className)} {...props} />;
};

/* ============ AppSidebar.Section ============ */
type AppSidebarSectionProps = ComponentProps<"div">;
const AppSidebarSection = ({ className, ...props }: AppSidebarSectionProps) => {
  return (
    <div
      className={cn("relative w-full px-3 py-2 space-y-px overflow-hidden", className)}
      {...props}
    />
  );
};

/* ============ AppSidebar.Item ============ */
type AppSidebarItemProps = Omit<ButtonRootProps, "variant">;
const AppSidebarItem = ({ className, ...props }: AppSidebarItemProps) => {
  return (
    <Button.Root
      variant="ghost"
      className={cn(
        "relative px-2 gap-1.5 rounded-lg w-full justify-start",
        "before:content-[''] before:absolute before:top-0 before:-bottom-px before:-left-[9999px] before:-right-[9999px]",
        className,
      )}
      {...props}
    />
  );
};

/* ============ AppSidebar.ThreadedItem ============ */
type AppSidebarThreadedItemProps = Omit<ButtonRootProps, "variant">;
const AppSidebarThreadedItem = ({ className, ...props }: AppSidebarThreadedItemProps) => {
  return (
    <Button.Root
      variant="ghost"
      className={cn(
        "relative px-2 gap-1.5 rounded-lg justify-start ml-5",
        "before:content-[''] before:absolute before:top-0 before:-bottom-px before:-left-[9999px] before:-right-[9999px]",
        "after:content-[''] after:absolute after:inset-y-0 after:-left-[5px] after:w-px after:bg-[var(--border-color-base)]",
        className,
      )}
      {...props}
    />
  );
};

/* ============ AppSidebar.Group ============ */
type AppSidebarGroupProps = ComponentProps<typeof Collapsible.Root>;
const AppSidebarGroup = ({ className, defaultOpen = true, ...props }: AppSidebarGroupProps) => {
  return (
    <Collapsible.Root
      defaultOpen={defaultOpen}
      className={cn("w-full flex flex-col gap-px", className)}
      {...props}
    />
  );
};

/* ============ AppSidebar.GroupTrigger ============ */
type AppSidebarGroupTriggerProps = Omit<ButtonRootProps, "variant">;
const AppSidebarGroupTrigger = ({ className, ...props }: AppSidebarGroupTriggerProps) => {
  return (
    <Collapsible.Trigger
      render={
        <Button.Root
          variant="ghost"
          className={cn(
            "group/trigger relative text-sm px-1.5 gap-px rounded-lg w-full justify-start",
            "before:content-[''] before:absolute before:top-0 before:-bottom-px before:-left-[9999px] before:-right-[9999px]",
            className,
          )}
          {...props}
        />
      }
    />
  );
};

/* ============ AppSidebar.GroupTriggerIndicator ============ */
type AppSidebarGroupTriggerIndicatorProps = ComponentProps<typeof CaretDownIcon>;
const AppSidebarGroupTriggerIndicator = ({
  className,
  ...props
}: AppSidebarGroupTriggerIndicatorProps) => {
  return (
    <CaretDownIcon
      data-trigger-indicator=""
      className={cn(
        "transition-transform -rotate-90 group-data-panel-open/trigger:rotate-0",
        className,
      )}
      {...props}
    />
  );
};

/* ============ AppSidebar.CollapsibleItem ============ */
type AppSidebarCollapsibleItemProps = ComponentProps<typeof Collapsible.Root>;
const AppSidebarCollapsibleItem = ({
  className,
  defaultOpen = true,
  ...props
}: AppSidebarCollapsibleItemProps) => {
  return (
    <Collapsible.Root
      defaultOpen={defaultOpen}
      className={cn("w-full flex flex-col gap-px", className)}
      {...props}
    />
  );
};

/* ============ AppSidebar.CollapsibleItemTrigger ============ */
type AppSidebarCollapsibleItemTriggerProps = Omit<ButtonRootProps, "variant">;
const AppSidebarCollapsibleItemTrigger = ({
  className,
  ...props
}: AppSidebarCollapsibleItemTriggerProps) => {
  return (
    <Collapsible.Trigger
      render={
        <Button.Root
          variant="ghost"
          className={cn(
            "group/trigger relative px-2 gap-1.5 rounded-lg w-full justify-start",
            "before:content-[''] before:absolute before:top-0 before:-bottom-px before:-left-[9999px] before:-right-[9999px]",
            "[&_[data-trigger-indicator]]:-ml-[5px]",
            className,
          )}
          {...props}
        />
      }
    />
  );
};

/* ============ AppSidebar.CollapsibleItemContents ============ */
type AppSidebarCollapsibleItemContentsProps = ComponentProps<typeof Collapsible.Panel>;
const AppSidebarCollapsibleItemContents = ({
  className,
  keepMounted = true,
  ...props
}: AppSidebarCollapsibleItemContentsProps) => {
  return (
    <Collapsible.Panel
      keepMounted={keepMounted}
      className={cn(
        "w-full flex flex-col gap-px pl-[11px] relative",
        "[&[hidden]:not([hidden='until-found'])]:hidden h-[var(--collapsible-panel-height)] overflow-hidden transition-all ease-out duration-[120ms]",
        "opacity-100 scale-100 origin-top data-[starting-style]:h-0 data-[starting-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[ending-style]:h-0 data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.98]",
        "[&>*]:shrink-0",
        className,
      )}
      {...props}
    />
  );
};

/* ============ AppSidebar.GroupContents ============ */
type AppSidebarGroupContentsProps = ComponentProps<typeof Collapsible.Panel>;
const AppSidebarGroupContents = ({
  className,
  keepMounted = true,
  ...props
}: AppSidebarGroupContentsProps) => {
  return (
    <Collapsible.Panel
      keepMounted={keepMounted}
      className={cn(
        "w-full flex flex-col gap-px",
        "[&[hidden]:not([hidden='until-found'])]:hidden h-[var(--collapsible-panel-height)] overflow-hidden transition-all ease-out duration-[120ms]",
        "opacity-100 scale-100 origin-top data-[starting-style]:h-0 data-[starting-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[ending-style]:h-0 data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.98]",
        "[&>*]:shrink-0",
        className,
      )}
      {...props}
    />
  );
};

/* ============ Exports ============ */
export const AppSidebar = {
  Root: AppSidebarRoot,
  Viewport: AppSidebarViewport,
  Section: AppSidebarSection,
  Item: AppSidebarItem,
  ThreadedItem: AppSidebarThreadedItem,
  Group: AppSidebarGroup,
  GroupTrigger: AppSidebarGroupTrigger,
  GroupTriggerIndicator: AppSidebarGroupTriggerIndicator,
  GroupContents: AppSidebarGroupContents,
  CollapsibleItem: AppSidebarCollapsibleItem,
  CollapsibleItemTrigger: AppSidebarCollapsibleItemTrigger,
  CollapsibleItemContents: AppSidebarCollapsibleItemContents,
};

export type {
  AppSidebarRootProps,
  AppSidebarViewportProps,
  AppSidebarSectionProps,
  AppSidebarItemProps,
  AppSidebarThreadedItemProps,
  AppSidebarGroupProps,
  AppSidebarGroupTriggerProps,
  AppSidebarGroupTriggerIndicatorProps,
  AppSidebarGroupContentsProps,
  AppSidebarCollapsibleItemProps,
  AppSidebarCollapsibleItemTriggerProps,
  AppSidebarCollapsibleItemContentsProps,
};
