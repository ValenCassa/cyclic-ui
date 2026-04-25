import { composeClassName, variants } from "@/lib/cn";

import type { ButtonRootProps } from "../button";
import { Button } from "../button";

/* ============ IconButton.Root ============ */
const iconButtonRootVariants = variants({
  extend: Button.rootVariants,
  base: "p-0!",
  variants: {
    variant: {
      base: "[&_svg]:text-button-base",
    },
  },
});

type IconButtonRootProps = ButtonRootProps;

function IconButtonRoot(props: IconButtonRootProps) {
  const { className, variant, size, ...restProps } = props;
  return (
    <Button.Root
      variant={variant}
      size={size}
      className={composeClassName(iconButtonRootVariants({ variant, size }), className)}
      {...restProps}
    />
  );
}

/* ============ Exports ============ */
export const IconButton = {
  Root: IconButtonRoot,
  rootVariants: iconButtonRootVariants,
};

export type { IconButtonRootProps };
