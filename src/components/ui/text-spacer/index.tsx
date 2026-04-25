import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "@/lib/cn";

type TextSpacerProps = useRender.ComponentProps<"span">;

function TextSpacer({ render, className, ...props }: TextSpacerProps) {
  const element = useRender({
    render,
    defaultTagName: "span",
    props: mergeProps<"span">({ className: cn("px-0.5", className) }, props),
  });

  return element;
}

export { TextSpacer, type TextSpacerProps };
