import { Button, type ButtonProps } from "@base-ui/react/button";

export type BaseButtonProps = ButtonProps;
export const BaseButton = (props: BaseButtonProps) => {
  return <Button {...props} />;
};
