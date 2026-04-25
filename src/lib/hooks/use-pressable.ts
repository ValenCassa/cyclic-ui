import { mergeProps } from "@react-aria/utils";
import { useFocusRing, useHover, usePress } from "react-aria";

interface UsePressableProps {
  isDisabled?: boolean;
}

export function usePressable({ isDisabled }: UsePressableProps = {}) {
  const { focusProps, isFocused, isFocusVisible } = useFocusRing();
  const { hoverProps, isHovered } = useHover({ isDisabled });
  const { pressProps, isPressed } = usePress({ isDisabled });

  const interactionProps = mergeProps(focusProps, hoverProps, pressProps);

  const dataAttrs = {
    "data-focused": isFocused ? "" : undefined,
    "data-focus-visible": isFocusVisible ? "" : undefined,
    "data-hovered": isHovered ? "" : undefined,
    "data-is-pressed": isPressed ? "" : undefined,
    "aria-disabled": isDisabled || undefined,
    disabled: isDisabled || undefined,
  };

  return { interactionProps, dataAttrs };
}
