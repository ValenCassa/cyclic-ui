// @vitest-environment jsdom
import { act, fireEvent } from "@testing-library/react";
import { describe, expect, test } from "vite-plus/test";
import { MenuPrimitive } from "../index";
import { renderMenu } from "./_setup";

function nextFrame() {
  return new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
}

describe("Popup transitions", () => {
  test("data-starting-style is applied on the very first commit after open", () => {
    const { getByRole } = renderMenu({
      children: <MenuPrimitive.List />,
    });
    fireEvent.mouseDown(getByRole("button"));
    const popup = getByRole("menu");
    // The frame between `open=true` and the RAF flip carries
    // `data-starting-style` and `transition: none`.
    expect(popup.hasAttribute("data-starting-style")).toBe(true);
    expect(popup.style.transition).toBe("none");
  });

  test("data-starting-style clears on the next animation frame", async () => {
    const { getByRole } = renderMenu({
      children: <MenuPrimitive.List />,
    });
    fireEvent.mouseDown(getByRole("button"));
    const popup = getByRole("menu");
    expect(popup.hasAttribute("data-starting-style")).toBe(true);
    await act(async () => {
      await nextFrame();
    });
    expect(popup.hasAttribute("data-starting-style")).toBe(false);
    expect(popup.style.transition).toBe("");
  });

  test("data-ending-style appears while closing", () => {
    const { getByRole } = renderMenu({
      defaultOpen: true,
      children: <MenuPrimitive.List />,
    });
    const popup = getByRole("menu");
    fireEvent.keyDown(popup, { key: "Escape" });
    // Re-query: the positioner stays mounted during the ending transition.
    const positioner = document.querySelector("[data-state='closed']");
    expect(positioner).not.toBeNull();
    const popupStillThere = document.querySelector("[role='menu']");
    expect(popupStillThere?.hasAttribute("data-ending-style")).toBe(true);
  });

  test("--transform-origin is computed from the resolved placement", () => {
    const { getByRole } = renderMenu({
      defaultOpen: true,
      children: <MenuPrimitive.List />,
    });
    const popup = getByRole("menu") as HTMLElement;
    // Default placement for a top-level menu is bottom-start → origin = top left.
    expect(popup.style.getPropertyValue("--transform-origin")).toBe("left top");
  });
});
