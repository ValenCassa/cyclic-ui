import { useRender } from "@base-ui/react/use-render";
import { cn } from "@/lib/cn";

/* ============ PageHeader.Root ============ */
type PageHeaderRootProps = useRender.ComponentProps<"header">;
const PageHeaderRoot = ({ render, className, ...props }: PageHeaderRootProps) => {
  return useRender({
    defaultTagName: "header",
    render,
    props: {
      className: cn(
        "w-full h-11 px-2 border-b border-base flex items-center justify-between",
        className,
      ),
      ...props,
    },
  });
};

/* ============ PageHeader.Group ============ */
type PageHeaderGroupProps = useRender.ComponentProps<"div">;
const PageHeaderGroup = ({ render, className, ...props }: PageHeaderGroupProps) => {
  return useRender({
    defaultTagName: "div",
    render,
    props: {
      className: cn("flex items-center gap-2", className),
      ...props,
    },
  });
};

/* ============ Exports ============ */
export const PageHeader = {
  Root: PageHeaderRoot,
  Group: PageHeaderGroup,
};

export type { PageHeaderRootProps, PageHeaderGroupProps };
