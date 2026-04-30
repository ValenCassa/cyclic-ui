import { Tabs as Base } from "@base-ui/react/tabs";
import type { ComponentProps } from "react";
import { composeClassName, cn } from "@/lib/cn";
import { TextSpacer, type TextSpacerProps } from "../text-spacer";

/* ============ PillTabs.Root ============ */
const PillTabsRoot = Base.Root;

/* ============ PillTabs.List ============ */
type PillTabsListProps = ComponentProps<typeof Base.List>;
const PillTabsList = ({ className, ...props }: PillTabsListProps) => {
  return (
    <Base.List className={composeClassName("flex items-center gap-2", className)} {...props} />
  );
};

/* ============ PillTabs.Tab ============ */
type PillTabsTabProps = ComponentProps<typeof Base.Tab>;
const PillTabsTab = ({ className, ...props }: PillTabsTabProps) => {
  return (
    <Base.Tab
      className={composeClassName(
        cn(
          "inline-flex gap-0.5 items-center justify-center text-sm px-2 h-7 rounded-full font-medium outline-none cursor-pointer border border-base",
          "bg-pill-tab text-pill-tab",
          "not-data-active:hover:bg-pill-tab-hover not-data-active:hover:text-pill-tab-hover",
          "data-active:bg-pill-tab-active data-active:text-pill-tab-active data-active:shadow-border-base data-active:border-transparent",
          "focus-visible:shadow-border-focus-visible data-active:focus-visible:shadow-border-focus-visible",
        ),
        className,
      )}
      {...props}
    />
  );
};

/* ============ PillTabs.Text ============ */
type PillTabsTextProps = TextSpacerProps;
const PillTabsText = TextSpacer;

/* ============ PillTabs.Panel ============ */
const PillTabsPanel = Base.Panel;

/* ============ PillTabs.Indicator ============ */
const PillTabsIndicator = Base.Indicator;

/* ============ Exports ============ */
export const PillTabs = {
  Root: PillTabsRoot,
  List: PillTabsList,
  Tab: PillTabsTab,
  Text: PillTabsText,
  Panel: PillTabsPanel,
  Indicator: PillTabsIndicator,
};

export type { PillTabsListProps, PillTabsTabProps, PillTabsTextProps };
