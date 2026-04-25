import { useRender } from "@base-ui/react/use-render";
import { ChevronRightIcon } from "@/components/icons/chevron-right-icon";
import { cn } from "@/lib/cn";
import { Button, type ButtonRootProps } from "../button";

/* ============ Breadcrumb.Root ============ */
type BreadcrumbRootProps = useRender.ComponentProps<"nav">;
const BreadcrumbRoot = ({ render, className, ...props }: BreadcrumbRootProps) => {
  return useRender({
    defaultTagName: "nav",
    render,
    props: {
      className: cn("flex items-center -space-x-0.5", className),
      ...props,
    },
  });
};

/* ============ Breadcrumb.Item ============ */
type BreadcrumbItemProps = Omit<ButtonRootProps, "variant">;
const BreadcrumbItem = ({ className, ...props }: BreadcrumbItemProps) => {
  return <Button.Root variant="ghost" className={cn("text-base", className)} {...props} />;
};

/* ============ Breadcrumb.Separator ============ */
type BreadcrumbSeparatorProps = useRender.ComponentProps<"span">;
const BreadcrumbSeparator = ({ render, className, ...props }: BreadcrumbSeparatorProps) => {
  return useRender({
    defaultTagName: "span",
    render: render ?? (
      <span aria-hidden>
        <ChevronRightIcon />
      </span>
    ),
    props: {
      className: cn("flex items-center text-light", className),
      ...props,
    },
  });
};

/* ============ Exports ============ */
export const Breadcrumb = {
  Root: BreadcrumbRoot,
  Item: BreadcrumbItem,
  Separator: BreadcrumbSeparator,
};

export type { BreadcrumbRootProps, BreadcrumbItemProps, BreadcrumbSeparatorProps };
