// @vitest-environment jsdom
import { fireEvent } from "@testing-library/react";
import { describe, expect, test, vi } from "vite-plus/test";
import { MenuPrimitive } from "../index";
import { renderMenu } from "./_setup";

describe("Item", () => {
  test("click fires onSelect and dismisses by default", () => {
    const onSelect = vi.fn();
    const { getByRole, queryByRole, onOpenChange } = renderMenu({
      defaultOpen: true,
      children: (
        <MenuPrimitive.List>
          <MenuPrimitive.Item onSelect={onSelect}>
            <MenuPrimitive.ItemText>Profile</MenuPrimitive.ItemText>
          </MenuPrimitive.Item>
        </MenuPrimitive.List>
      ),
    });
    fireEvent.click(getByRole("menuitem", { name: "Profile" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(queryByRole("menu")).toBeNull();
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  test("Enter activates the item", () => {
    const onSelect = vi.fn();
    const { getByRole } = renderMenu({
      defaultOpen: true,
      children: (
        <MenuPrimitive.List>
          <MenuPrimitive.Item onSelect={onSelect}>
            <MenuPrimitive.ItemText>Profile</MenuPrimitive.ItemText>
          </MenuPrimitive.Item>
        </MenuPrimitive.List>
      ),
    });
    fireEvent.keyDown(getByRole("menuitem", { name: "Profile" }), { key: "Enter" });
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  test("Space activates the item", () => {
    const onSelect = vi.fn();
    const { getByRole } = renderMenu({
      defaultOpen: true,
      children: (
        <MenuPrimitive.List>
          <MenuPrimitive.Item onSelect={onSelect}>
            <MenuPrimitive.ItemText>Profile</MenuPrimitive.ItemText>
          </MenuPrimitive.Item>
        </MenuPrimitive.List>
      ),
    });
    fireEvent.keyDown(getByRole("menuitem", { name: "Profile" }), { key: " " });
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  test("closeOnSelect={false} keeps the menu open after activation", () => {
    const { getByRole } = renderMenu({
      defaultOpen: true,
      children: (
        <MenuPrimitive.List>
          <MenuPrimitive.Item closeOnSelect={false}>
            <MenuPrimitive.ItemText>Profile</MenuPrimitive.ItemText>
          </MenuPrimitive.Item>
        </MenuPrimitive.List>
      ),
    });
    fireEvent.click(getByRole("menuitem", { name: "Profile" }));
    expect(getByRole("menu")).toBeDefined();
  });

  test("disabled items don't fire onSelect", () => {
    const onSelect = vi.fn();
    const { getByRole } = renderMenu({
      defaultOpen: true,
      children: (
        <MenuPrimitive.List>
          <MenuPrimitive.Item disabled onSelect={onSelect}>
            <MenuPrimitive.ItemText>Profile</MenuPrimitive.ItemText>
          </MenuPrimitive.Item>
        </MenuPrimitive.List>
      ),
    });
    const item = getByRole("menuitem", { name: "Profile" });
    expect(item.getAttribute("aria-disabled")).toBe("true");
    expect(item.hasAttribute("data-disabled")).toBe(true);
    fireEvent.click(item);
    expect(onSelect).not.toHaveBeenCalled();
  });
});

describe("ItemText / ItemIcon", () => {
  test("ItemText renders its string children", () => {
    const { getByText } = renderMenu({
      defaultOpen: true,
      children: (
        <MenuPrimitive.List>
          <MenuPrimitive.Item>
            <MenuPrimitive.ItemText>Profile</MenuPrimitive.ItemText>
          </MenuPrimitive.Item>
        </MenuPrimitive.List>
      ),
    });
    expect(getByText("Profile")).toBeDefined();
  });

  test("ItemIcon renders its node and is aria-hidden", () => {
    const { getByTestId } = renderMenu({
      defaultOpen: true,
      children: (
        <MenuPrimitive.List>
          <MenuPrimitive.Item>
            <MenuPrimitive.ItemIcon>
              <svg data-testid="my-icon" />
            </MenuPrimitive.ItemIcon>
            <MenuPrimitive.ItemText>Profile</MenuPrimitive.ItemText>
          </MenuPrimitive.Item>
        </MenuPrimitive.List>
      ),
    });
    const icon = getByTestId("my-icon");
    expect(icon.parentElement?.getAttribute("aria-hidden")).toBe("true");
  });
});
