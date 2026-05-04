import {
  type ComponentProps,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { useListItem } from "@floating-ui/react";
import { mergeProps } from "@react-aria/utils";
import { use } from "react";
import {
  MenuCheckboxGroupContext,
  type MenuCheckboxGroupContextValue,
  MenuItemContext,
  MenuListContext,
  MenuRadioGroupContext,
  type MenuRadioGroupContextValue,
  useMenuRootContext,
} from "./context";
import { useDismissAll } from "./root";
import { useCheckboxGroup, useRadioGroup } from "./parts";

/* ============================================================
 * RadioGroup — single-select group
 * ============================================================ */
export interface MenuRadioGroupProps {
  children: ReactNode;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Close the menu chain after selection. Default true. */
  closeOnSelect?: boolean;
}

export function MenuRadioGroup({
  children,
  value: valueProp,
  defaultValue,
  onValueChange,
  closeOnSelect = true,
}: MenuRadioGroupProps) {
  const [uncontrolled, setUncontrolled] = useState<string | null>(defaultValue ?? null);
  const isControlled = valueProp !== undefined;
  const value = isControlled ? valueProp : uncontrolled;

  const setValue = useCallback(
    (next: string) => {
      if (!isControlled) setUncontrolled(next);
      onValueChange?.(next);
    },
    [isControlled, onValueChange],
  );

  const ctx: MenuRadioGroupContextValue = useMemo(
    () => ({ value: value ?? null, setValue, closeOnSelect }),
    [value, setValue, closeOnSelect],
  );

  return (
    <MenuRadioGroupContext value={ctx}>
      <div role="group">{children}</div>
    </MenuRadioGroupContext>
  );
}

/* ============================================================
 * RadioItem
 * ============================================================ */
export interface MenuRadioItemProps extends Omit<ComponentProps<"div">, "onSelect"> {
  value: string;
  searchKeywords?: string[];
  disabled?: boolean;
}

export function MenuRadioItem({
  value,
  searchKeywords,
  disabled,
  children,
  onClick,
  ...props
}: MenuRadioItemProps) {
  const root = useMenuRootContext();
  const group = useRadioGroup();
  const dismissAll = useDismissAll();
  if (!group) {
    throw new Error("<Menu.RadioItem> must be inside <Menu.RadioGroup>");
  }
  const id = useId();
  const item = useListItem();
  const { inShadow } = use(MenuListContext);
  const isActive = !inShadow && root.activeIndex === item.index;
  const selected = group.value === value;

  const [displayLabel, setDisplayLabel] = useState("");
  const [icon, setIcon] = useState<ReactNode>(null);
  const itemCtx = useMemo(() => ({ setDisplayLabel, setIcon }), []);

  const select = useCallback(() => {
    if (disabled) return;
    group.setValue(value);
    if (group.closeOnSelect) dismissAll();
  }, [disabled, group, value, dismissAll]);

  const register = root.registerDescriptor;
  const searchKeywordsKey = useMemo(() => (searchKeywords ?? []).join("\0"), [searchKeywords]);
  // Latest group via ref so re-renders that produce a new group context
  // don't re-register the descriptor.
  const groupRef = useRef(group);
  groupRef.current = group;

  useEffect(() => {
    if (disabled) return;
    if (!displayLabel && searchKeywordsKey === "") return;
    const keywords = searchKeywordsKey === "" ? [] : searchKeywordsKey.split("\0");
    const terms = [displayLabel, ...keywords].filter((t) => t.length > 0);
    return register({
      id,
      displayLabel,
      searchTerms: terms,
      path: [],
      onSelect: () => groupRef.current.setValue(value),
      kind: "radio",
      icon,
      selected,
      disabled,
    });
  }, [id, displayLabel, searchKeywordsKey, disabled, register, value, selected, icon]);

  const elementProps = root.getItemProps({
    onClick: (event: React.MouseEvent<HTMLDivElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      select();
    },
    onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.defaultPrevented) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        select();
      }
    },
  });

  return (
    <MenuItemContext value={itemCtx}>
      <div
        ref={item.ref}
        role="menuitemradio"
        id={id}
        tabIndex={isActive ? 0 : -1}
        aria-checked={selected}
        aria-disabled={disabled || undefined}
        data-disabled={disabled ? "" : undefined}
        data-highlighted={isActive ? "" : undefined}
        data-selected={selected ? "" : undefined}
        {...mergeProps(props as Record<string, unknown>, elementProps)}
      >
        {children}
      </div>
    </MenuItemContext>
  );
}

/* ============================================================
 * CheckboxGroup — multi-select group
 * ============================================================ */
export interface MenuCheckboxGroupProps {
  children: ReactNode;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}

export function MenuCheckboxGroup({
  children,
  value: valueProp,
  defaultValue,
  onValueChange,
}: MenuCheckboxGroupProps) {
  const [uncontrolled, setUncontrolled] = useState<string[]>(defaultValue ?? []);
  const isControlled = valueProp !== undefined;
  const value = isControlled ? valueProp : uncontrolled;

  const toggle = useCallback(
    (item: string) => {
      const next = value.includes(item) ? value.filter((v) => v !== item) : [...value, item];
      if (!isControlled) setUncontrolled(next);
      onValueChange?.(next);
    },
    [value, isControlled, onValueChange],
  );

  const ctx: MenuCheckboxGroupContextValue = useMemo(() => ({ value, toggle }), [value, toggle]);

  return (
    <MenuCheckboxGroupContext value={ctx}>
      <div role="group">{children}</div>
    </MenuCheckboxGroupContext>
  );
}

/* ============================================================
 * CheckboxItem
 * ============================================================ */
export interface MenuCheckboxItemProps extends Omit<ComponentProps<"div">, "onSelect"> {
  value: string;
  searchKeywords?: string[];
  disabled?: boolean;
}

export function MenuCheckboxItem({
  value,
  searchKeywords,
  disabled,
  children,
  onClick,
  ...props
}: MenuCheckboxItemProps) {
  const root = useMenuRootContext();
  const group = useCheckboxGroup();
  if (!group) {
    throw new Error("<Menu.CheckboxItem> must be inside <Menu.CheckboxGroup>");
  }
  const id = useId();
  const item = useListItem();
  const { inShadow } = use(MenuListContext);
  const isActive = !inShadow && root.activeIndex === item.index;
  const selected = group.value.includes(value);

  const [displayLabel, setDisplayLabel] = useState("");
  const [icon, setIcon] = useState<ReactNode>(null);
  const itemCtx = useMemo(() => ({ setDisplayLabel, setIcon }), []);

  const select = useCallback(() => {
    if (disabled) return;
    group.toggle(value);
  }, [disabled, group, value]);

  const register = root.registerDescriptor;
  const searchKeywordsKey = useMemo(() => (searchKeywords ?? []).join("\0"), [searchKeywords]);
  const groupRef = useRef(group);
  groupRef.current = group;

  useEffect(() => {
    if (disabled) return;
    if (!displayLabel && searchKeywordsKey === "") return;
    const keywords = searchKeywordsKey === "" ? [] : searchKeywordsKey.split("\0");
    const terms = [displayLabel, ...keywords].filter((t) => t.length > 0);
    return register({
      id,
      displayLabel,
      searchTerms: terms,
      path: [],
      onSelect: () => groupRef.current.toggle(value),
      kind: "checkbox",
      icon,
      selected,
      disabled,
    });
  }, [id, displayLabel, searchKeywordsKey, disabled, register, value, selected, icon]);

  const elementProps = root.getItemProps({
    onClick: (event: React.MouseEvent<HTMLDivElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      select();
    },
    onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.defaultPrevented) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        select();
      }
    },
  });

  return (
    <MenuItemContext value={itemCtx}>
      <div
        ref={item.ref}
        role="menuitemcheckbox"
        id={id}
        tabIndex={isActive ? 0 : -1}
        aria-checked={selected}
        aria-disabled={disabled || undefined}
        data-disabled={disabled ? "" : undefined}
        data-highlighted={isActive ? "" : undefined}
        data-selected={selected ? "" : undefined}
        {...mergeProps(props as Record<string, unknown>, elementProps)}
      >
        {children}
      </div>
    </MenuItemContext>
  );
}
