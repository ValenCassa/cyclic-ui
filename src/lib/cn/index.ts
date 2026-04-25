import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { createTV } from "tailwind-variants";

const twMergeConfig = {
  override: {
    theme: {
      text: ["sm", "md", "lg"],
    },
    classGroups: {
      "font-size": ["text-sm", "text-md", "text-lg"],
      "text-color": [
        "text-base",
        "text-subtle",
        "text-light",
        "text-muted",
        "text-button-base",
        "text-button-base-hover",
        "text-button-ghost",
        "text-button-ghost-hover",
        "text-button-outlined",
        "text-button-outlined-hover",
        "text-pill-tab",
        "text-pill-tab-hover",
        "text-pill-tab-active",
        "text-menu-item",
        "text-menu-item-hover",
      ],
      "bg-color": [
        "bg-base",
        "bg-muted",
        "bg-subtle",
        "bg-light",
        "bg-body",
        "bg-button-base",
        "bg-button-base-hover",
        "bg-button-ghost",
        "bg-button-ghost-hover",
        "bg-button-outlined",
        "bg-button-outlined-hover",
        "bg-pill-tab",
        "bg-pill-tab-hover",
        "bg-pill-tab-active",
        "bg-menu-item",
        "bg-menu-item-hover",
      ],
      "border-color": ["border-base", "border-strong", "border-button-outlined"],
      shadow: [
        "shadow-border-base",
        "shadow-border-subtle",
        "shadow-border-focused",
        "shadow-border-focus-visible",
        "shadow-body",
        "shadow-flyover",
      ],
      "font-weight": ["font-normal", "font-medium", "font-semibold"],
      leading: ["leading-sm", "leading-base", "leading-lg"],
    },
  },
};
const extendedTwMerge = extendTailwindMerge(twMergeConfig);

export function cn(...classNames: ClassValue[]) {
  return extendedTwMerge(clsx(classNames));
}

/**
 * Compose classNames for Base UI components.
 * Base UI's className prop can be a string or a function `(state) => string | undefined`.
 * This utility merges base classes with an optional className (string or function).
 */
export function composeClassName<TState>(
  baseClasses: string,
  className: string | ((state: TState) => string | undefined) | undefined,
): (state: TState) => string {
  return (state) =>
    extendedTwMerge(baseClasses, typeof className === "function" ? className(state) : className);
}

export const variants = createTV({ twMergeConfig });
