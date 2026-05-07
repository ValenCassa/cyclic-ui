// @vitest-environment jsdom
import { fireEvent, render } from "@testing-library/react";
import { describe, expect, test } from "vite-plus/test";
import { MenuPrimitive } from "../index";
import "./_setup";

describe("Trigger `render` prop", () => {
  test("clones the provided element instead of rendering a default <button>", () => {
    const { getByTestId, queryByRole } = render(
      <MenuPrimitive.Root>
        <MenuPrimitive.Trigger
          render={
            <button data-testid="custom" type="button">
              Custom
            </button>
          }
        />
        <MenuPrimitive.Portal>
          <MenuPrimitive.Positioner>
            <MenuPrimitive.Popup>
              <MenuPrimitive.List />
            </MenuPrimitive.Popup>
          </MenuPrimitive.Positioner>
        </MenuPrimitive.Portal>
      </MenuPrimitive.Root>,
    );
    const custom = getByTestId("custom");
    expect(custom).toBeDefined();
    expect(custom.getAttribute("aria-haspopup")).toBe("menu");
    fireEvent.mouseDown(custom);
    expect(queryByRole("menu")).toBeDefined();
  });
});
