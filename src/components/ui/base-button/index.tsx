import { usePressable } from "@/lib/hooks/use-pressable";
import { Button, type ButtonProps } from "@base-ui/react/button";
import { mergeProps } from "@react-aria/utils";

export type BaseButtonProps = ButtonProps;
export const BaseButton = ({ disabled, ...props }: BaseButtonProps) => {
  const { interactionProps, dataAttrs } = usePressable({ isDisabled: disabled });
  return <Button {...mergeProps(props, interactionProps, dataAttrs)} />;
};
