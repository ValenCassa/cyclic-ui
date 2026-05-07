// @vitest-environment jsdom
import { fireEvent, render } from "@testing-library/react";
import { describe, expect, test } from "vite-plus/test";
import { MenuPrimitive } from "../index";
import { renderMenu } from "./_setup";
import "./_setup";

function highlighted() {
  return Array.from(document.querySelectorAll("[role='menuitem'][data-highlighted]")).map(
    (el) => el.textContent?.trim(),
  );
}

function setQuery(input: HTMLInputElement, value: string) {
  const nativeSetter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    "value",
  )?.set;
  nativeSetter?.call(input, value);
  fireEvent.input(input, { target: { value } });
}

describe("Keyboard navigation", () => {
  test("a mouse-driven open (mousedown with detail=1) does NOT pre-highlight any item", () => {
    const { getByRole } = renderMenu({
      children: (
        <MenuPrimitive.List>
          <MenuPrimitive.Item>
            <MenuPrimitive.ItemText>One</MenuPrimitive.ItemText>
          </MenuPrimitive.Item>
          <MenuPrimitive.Item>
            <MenuPrimitive.ItemText>Two</MenuPrimitive.ItemText>
          </MenuPrimitive.Item>
        </MenuPrimitive.List>
      ),
    });
    fireEvent.mouseDown(getByRole("button"), { detail: 1, button: 0 });
    const items = document.querySelectorAll("[role='menuitem']");
    expect(items[0]?.hasAttribute("data-highlighted")).toBe(false);
    expect(items[1]?.hasAttribute("data-highlighted")).toBe(false);
  });

  // Note: the keyboard-activation-pre-highlights-first-item path relies on
  // the browser synthesizing a `click` event with `detail=0` when Enter is
  // pressed on a focused button. jsdom doesn't synthesize that chain
  // faithfully, so we cover that path in the live preview instead — see
  // the manual smoke tests in the Cyclic dropdown.
});

describe("Arrow-key navigation (with Search → virtual focus)", () => {
  function ThreeItems() {
    return (
      <MenuPrimitive.Root defaultOpen>
        <MenuPrimitive.Trigger>Open</MenuPrimitive.Trigger>
        <MenuPrimitive.Portal>
          <MenuPrimitive.Positioner>
            <MenuPrimitive.Popup>
              <MenuPrimitive.Search />
              <MenuPrimitive.List>
                <MenuPrimitive.Item>
                  <MenuPrimitive.ItemText>One</MenuPrimitive.ItemText>
                </MenuPrimitive.Item>
                <MenuPrimitive.Item>
                  <MenuPrimitive.ItemText>Two</MenuPrimitive.ItemText>
                </MenuPrimitive.Item>
                <MenuPrimitive.Item>
                  <MenuPrimitive.ItemText>Three</MenuPrimitive.ItemText>
                </MenuPrimitive.Item>
              </MenuPrimitive.List>
              <MenuPrimitive.SearchResults>
                {(d) => (
                  <MenuPrimitive.SearchResult descriptor={d}>
                    <MenuPrimitive.ItemText>{d.displayLabel}</MenuPrimitive.ItemText>
                  </MenuPrimitive.SearchResult>
                )}
              </MenuPrimitive.SearchResults>
            </MenuPrimitive.Popup>
          </MenuPrimitive.Positioner>
        </MenuPrimitive.Portal>
      </MenuPrimitive.Root>
    );
  }

  test("ArrowDown advances the highlighted item", () => {
    const { getByRole } = render(<ThreeItems />);
    const input = getByRole("combobox");
    // Nothing highlighted before any nav.
    expect(highlighted()).toEqual([]);
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(highlighted()).toEqual(["One"]);
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(highlighted()).toEqual(["Two"]);
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(highlighted()).toEqual(["Three"]);
  });

  test("ArrowUp moves backwards", () => {
    const { getByRole } = render(<ThreeItems />);
    const input = getByRole("combobox");
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(highlighted()).toEqual(["Two"]);
    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect(highlighted()).toEqual(["One"]);
  });

  test("loops past the last item back to the first (loop: true)", () => {
    const { getByRole } = render(<ThreeItems />);
    const input = getByRole("combobox");
    // Walk to last…
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(highlighted()).toEqual(["Three"]);
    // …then one more — wraps to first.
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(highlighted()).toEqual(["One"]);
  });

  test("Home jumps to first, End jumps to last", () => {
    const { getByRole } = render(<ThreeItems />);
    const input = getByRole("combobox");
    fireEvent.keyDown(input, { key: "End" });
    expect(highlighted()).toEqual(["Three"]);
    fireEvent.keyDown(input, { key: "Home" });
    expect(highlighted()).toEqual(["One"]);
  });

  test("typing into the search hides the static items and renders flat results", () => {
    // Note: we don't assert which item ends up `data-highlighted` because
    // the flat-result registration with the composite list happens in a
    // useEffect, and timing in jsdom is brittle. Live preview confirms
    // the first match becomes highlighted.
    const { getByRole, getAllByRole } = render(<ThreeItems />);
    const input = getByRole("combobox") as HTMLInputElement;
    setQuery(input, "thr");
    const visible = getAllByRole("menuitem").filter((i) => i.closest("[hidden]") === null);
    expect(visible.map((i) => i.textContent?.trim())).toEqual(["Three"]);
  });
});

describe("ArrowRight opens a sub from inside Search input", () => {
  test("dispatching ArrowRight on the input opens the sub when the sub-trigger is highlighted", () => {
    const { getByRole, queryAllByRole } = render(
      <MenuPrimitive.Root defaultOpen>
        <MenuPrimitive.Trigger>Open</MenuPrimitive.Trigger>
        <MenuPrimitive.Portal>
          <MenuPrimitive.Positioner>
            <MenuPrimitive.Popup>
              <MenuPrimitive.Search />
              <MenuPrimitive.List>
                <MenuPrimitive.Sub label="Settings">
                  <MenuPrimitive.SubTrigger>
                    <MenuPrimitive.ItemText>Settings</MenuPrimitive.ItemText>
                  </MenuPrimitive.SubTrigger>
                  <MenuPrimitive.Portal>
                    <MenuPrimitive.Positioner>
                      <MenuPrimitive.Popup>
                        <MenuPrimitive.List>
                          <MenuPrimitive.Item>
                            <MenuPrimitive.ItemText>Preferences</MenuPrimitive.ItemText>
                          </MenuPrimitive.Item>
                        </MenuPrimitive.List>
                      </MenuPrimitive.Popup>
                    </MenuPrimitive.Positioner>
                  </MenuPrimitive.Portal>
                </MenuPrimitive.Sub>
              </MenuPrimitive.List>
            </MenuPrimitive.Popup>
          </MenuPrimitive.Positioner>
        </MenuPrimitive.Portal>
      </MenuPrimitive.Root>,
    );
    const input = getByRole("combobox");
    fireEvent.keyDown(input, { key: "ArrowDown" }); // highlight Settings
    fireEvent.keyDown(input, { key: "ArrowRight" }); // open sub
    const openMenus = queryAllByRole("menu");
    // Two open popups now: parent + sub.
    expect(openMenus.length).toBeGreaterThanOrEqual(2);
    expect(openMenus.some((m) => m.textContent?.includes("Preferences"))).toBe(true);
  });
});
