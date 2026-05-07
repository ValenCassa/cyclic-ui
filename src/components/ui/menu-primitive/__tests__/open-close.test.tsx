// @vitest-environment jsdom
import { fireEvent } from "@testing-library/react";
import { describe, expect, test } from "vite-plus/test";
import { MenuPrimitive } from "../index";
import { renderMenu } from "./_setup";

describe("Open / close", () => {
  test("clicking the trigger opens the menu", () => {
    const { getByRole, queryByRole, onOpenChange } = renderMenu({
      children: (
        <MenuPrimitive.List>
          <MenuPrimitive.Item>
            <MenuPrimitive.ItemText>Profile</MenuPrimitive.ItemText>
          </MenuPrimitive.Item>
        </MenuPrimitive.List>
      ),
    });

    expect(queryByRole("menu")).toBeNull();

    // useClick fires on `mousedown` (toggle), so a real click — which fires
    // pointerdown → mousedown → mouseup → click — opens the popup on the
    // first mousedown.
    fireEvent.mouseDown(getByRole("button"));

    expect(getByRole("menu")).toBeDefined();
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  test("clicking the trigger again closes it (toggle)", () => {
    const { getByRole, queryByRole, onOpenChange } = renderMenu({
      defaultOpen: true,
      children: <MenuPrimitive.List />,
    });

    expect(getByRole("menu")).toBeDefined();
    fireEvent.mouseDown(getByRole("button"));
    expect(queryByRole("menu")).toBeNull();
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  test("trigger reflects open state via aria + data attrs", () => {
    const { getByRole } = renderMenu({
      children: <MenuPrimitive.List />,
    });
    const trigger = getByRole("button");

    expect(trigger.getAttribute("aria-expanded")).toBeNull();
    expect(trigger.getAttribute("data-state")).toBe("closed");
    expect(trigger.hasAttribute("data-popup-open")).toBe(false);
    expect(trigger.hasAttribute("data-pressed")).toBe(false);

    fireEvent.mouseDown(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(trigger.getAttribute("data-state")).toBe("open");
    expect(trigger.hasAttribute("data-popup-open")).toBe(true);
    expect(trigger.hasAttribute("data-pressed")).toBe(true);
  });

  test("Escape closes the menu", () => {
    const { getByRole, queryByRole } = renderMenu({
      defaultOpen: true,
      children: <MenuPrimitive.List />,
    });
    fireEvent.keyDown(getByRole("menu"), { key: "Escape" });
    expect(queryByRole("menu")).toBeNull();
  });
});
