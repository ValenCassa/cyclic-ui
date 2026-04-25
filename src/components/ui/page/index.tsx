import { useRender } from "@base-ui/react/use-render";
import { cn } from "@/lib/cn";

/* ============ Page.Header ============ */
type PageHeaderProps = useRender.ComponentProps<"header">;
const PageHeader = ({ render, className, ...props }: PageHeaderProps) => {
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

/* ============ Exports ============ */
export const Page = {
  Header: PageHeader,
};

export type { PageHeaderProps };
