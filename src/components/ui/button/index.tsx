import { composeClassName, variants } from "@/lib/cn";
import { BaseButton, type BaseButtonProps } from "../base-button";
import type { VariantProps } from "tailwind-variants";
import { TextSpacer, type TextSpacerProps } from "../text-spacer";

/* ============ Button.Root ============ */
const buttonRootVariants = variants({
  base: [
    "inline-flex items-center justify-center font-medium rounded-full outline-none",
    "not-[[data-tooltip-trigger]]:data-popup-open:shadow-border-focused",
    "focus-visible:shadow-border-focus-visible",
    "aria-disabled:opacity-50 aria-disabled:cursor-not-allowed",

    "[&_svg:not([class*='text-'])]:text-light",
    "not-[[data-tooltip-trigger]]:data-popup-open:[&_svg:not([class*='text-'])]:text-inherit",
    "hover:[&_svg:not([class*='text-'])]:text-inherit focus-visible:[&_svg:not([class*='text-'])]:text-inherit active:[&_svg:not([class*='text-'])]:text-inherit!",
  ],
  variants: {
    variant: {
      base: [
        "bg-button-base text-button-base shadow-border-base",
        "hover:bg-button-base-hover hover:text-button-base-hover",
        "active:text-button-base active:bg-button-base-hover",
      ],
      ghost: [
        "bg-button-ghost text-button-ghost",
        "hover:bg-button-ghost-hover hover:text-button-ghost-hover",
        "active:text-button-ghost-hover active:bg-button-ghost-hover",
      ],
      outlined: [
        "bg-button-outlined text-button-outlined border border-button-outlined",
        "hover:bg-button-outlined-hover hover:text-button-outlined-hover",
        "active:text-button-outlined-hover active:bg-button-outlined-hover",
      ],
    },
    size: {
      sm: "px-2 h-6 min-w-6 [&_svg]:size-3 gap-0.5 text-sm",
      md: "px-2.5 h-7 min-w-7 [&_svg]:size-3.5 gap-1 text-md",
    },
  },
  defaultVariants: {
    variant: "base",
    size: "md",
  },
});

type ButtonRootProps = BaseButtonProps & VariantProps<typeof buttonRootVariants>;
const ButtonRoot = ({ className, variant, size, ...props }: ButtonRootProps) => {
  return (
    <BaseButton
      className={composeClassName(buttonRootVariants({ variant, size }), className)}
      {...props}
    />
  );
};

/* ============ Button.Text ============ */
type ButtonTextProps = TextSpacerProps;
const ButtonText = TextSpacer;

/* ============ Exports ============ */
export const Button = {
  Root: ButtonRoot,
  Text: ButtonText,
  rootVariants: buttonRootVariants,
};

export type { ButtonRootProps, ButtonTextProps };
