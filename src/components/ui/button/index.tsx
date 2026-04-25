import { composeClassName, variants } from "@/lib/cn";
import { BaseButton, type BaseButtonProps } from "../base-button";
import type { VariantProps } from "tailwind-variants";
import { TextSpacer, type TextSpacerProps } from "../text-spacer";

/* ============ Button.Root ============ */
const buttonRootVariants = variants({
  base: [
    "inline-flex items-center justify-center font-medium rounded-full outline-none",
    "not-[[data-tooltip-trigger]]:data-popup-open:shadow-border-focused",
    "data-focus-visible:shadow-border-focus-visible",
    "aria-disabled:opacity-50 aria-disabled:cursor-not-allowed",

    "[&_svg:not([class*='text-'])]:text-light",
    "not-[[data-tooltip-trigger]]:data-popup-open:[&_svg:not([class*='text-'])]:text-inherit",
    "data-hovered:[&_svg:not([class*='text-'])]:text-inherit data-focused:[&_svg:not([class*='text-'])]:text-inherit data-focus-visible:[&_svg:not([class*='text-'])]:text-inherit data-is-pressed:[&_svg:not([class*='text-'])]:text-inherit!",
    "data-pressed:[&_svg:not([class*='text-'])]:text-inherit data-pressed:shadow-border-focused",
  ],
  variants: {
    variant: {
      base: [
        "bg-button-base text-button-base shadow-border-base",
        "data-hovered:bg-button-base-hover data-hovered:text-button-base-hover",
        "data-pressed:text-button-base-hover",
        "data-is-pressed:text-button-base data-is-pressed:bg-button-base-hover",
      ],
      ghost: [
        "bg-button-ghost text-button-ghost",
        "data-hovered:bg-button-ghost-hover data-hovered:text-button-ghost-hover",
        "data-pressed:text-button-ghost-hover",
        "data-is-pressed:text-button-ghost-hover data-is-pressed:bg-button-ghost-hover",
      ],
      outlined: [
        "bg-button-outlined text-button-outlined border border-button-outlined",
        "data-hovered:bg-button-outlined-hover data-hovered:text-button-outlined-hover",
        "data-pressed:text-button-outlined-hover",
        "data-is-pressed:text-button-outlined-hover data-is-pressed:bg-button-outlined-hover",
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
