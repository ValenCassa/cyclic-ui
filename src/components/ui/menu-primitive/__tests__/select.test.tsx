// @vitest-environment jsdom
import { fireEvent, render } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, test, vi } from "vite-plus/test";
import { MenuPrimitive } from "../index";
import "./_setup"; // installs afterEach cleanup

describe("RadioGroup / RadioItem", () => {
  test("clicking a radio item updates the group's value", () => {
    const onValueChange = vi.fn();
    const { getByRole } = render(
      <MenuPrimitive.Root defaultOpen>
        <MenuPrimitive.Trigger>Open</MenuPrimitive.Trigger>
        <MenuPrimitive.Portal>
          <MenuPrimitive.Positioner>
            <MenuPrimitive.Popup>
              <MenuPrimitive.List>
                <MenuPrimitive.RadioGroup defaultValue="asc" onValueChange={onValueChange}>
                  <MenuPrimitive.RadioItem value="asc">
                    <MenuPrimitive.ItemText>Ascending</MenuPrimitive.ItemText>
                  </MenuPrimitive.RadioItem>
                  <MenuPrimitive.RadioItem value="desc">
                    <MenuPrimitive.ItemText>Descending</MenuPrimitive.ItemText>
                  </MenuPrimitive.RadioItem>
                </MenuPrimitive.RadioGroup>
              </MenuPrimitive.List>
            </MenuPrimitive.Popup>
          </MenuPrimitive.Positioner>
        </MenuPrimitive.Portal>
      </MenuPrimitive.Root>,
    );
    fireEvent.click(getByRole("menuitemradio", { name: "Descending" }));
    expect(onValueChange).toHaveBeenCalledWith("desc");
  });

  test("the selected radio item gets data-selected and aria-checked", () => {
    function Harness() {
      const [value, setValue] = useState("asc");
      return (
        <MenuPrimitive.Root defaultOpen>
          <MenuPrimitive.Trigger>Open</MenuPrimitive.Trigger>
          <MenuPrimitive.Portal>
            <MenuPrimitive.Positioner>
              <MenuPrimitive.Popup>
                <MenuPrimitive.List>
                  <MenuPrimitive.RadioGroup value={value} onValueChange={setValue}>
                    <MenuPrimitive.RadioItem value="asc">
                      <MenuPrimitive.ItemText>Ascending</MenuPrimitive.ItemText>
                    </MenuPrimitive.RadioItem>
                    <MenuPrimitive.RadioItem value="desc">
                      <MenuPrimitive.ItemText>Descending</MenuPrimitive.ItemText>
                    </MenuPrimitive.RadioItem>
                  </MenuPrimitive.RadioGroup>
                </MenuPrimitive.List>
              </MenuPrimitive.Popup>
            </MenuPrimitive.Positioner>
          </MenuPrimitive.Portal>
        </MenuPrimitive.Root>
      );
    }
    const { getByRole } = render(<Harness />);
    const asc = getByRole("menuitemradio", { name: "Ascending" });
    const desc = getByRole("menuitemradio", { name: "Descending" });
    expect(asc.getAttribute("aria-checked")).toBe("true");
    expect(asc.hasAttribute("data-selected")).toBe(true);
    expect(desc.getAttribute("aria-checked")).toBe("false");

    fireEvent.click(desc);
    expect(desc.getAttribute("aria-checked")).toBe("true");
    expect(asc.getAttribute("aria-checked")).toBe("false");
  });
});

describe("CheckboxGroup / CheckboxItem", () => {
  test("clicking toggles inclusion in the array", () => {
    const onValueChange = vi.fn();
    const { getByRole } = render(
      <MenuPrimitive.Root defaultOpen>
        <MenuPrimitive.Trigger>Open</MenuPrimitive.Trigger>
        <MenuPrimitive.Portal>
          <MenuPrimitive.Positioner>
            <MenuPrimitive.Popup>
              <MenuPrimitive.List>
                <MenuPrimitive.CheckboxGroup defaultValue={["a"]} onValueChange={onValueChange}>
                  <MenuPrimitive.CheckboxItem value="a">
                    <MenuPrimitive.ItemText>A</MenuPrimitive.ItemText>
                  </MenuPrimitive.CheckboxItem>
                  <MenuPrimitive.CheckboxItem value="b">
                    <MenuPrimitive.ItemText>B</MenuPrimitive.ItemText>
                  </MenuPrimitive.CheckboxItem>
                </MenuPrimitive.CheckboxGroup>
              </MenuPrimitive.List>
            </MenuPrimitive.Popup>
          </MenuPrimitive.Positioner>
        </MenuPrimitive.Portal>
      </MenuPrimitive.Root>,
    );
    fireEvent.click(getByRole("menuitemcheckbox", { name: "B" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["a", "b"]);
    // Clicking 'a' again removes it from the array.
    fireEvent.click(getByRole("menuitemcheckbox", { name: "A" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["b"]);
  });

  test("checkbox click does NOT close the menu", () => {
    const onOpenChange = vi.fn();
    const { getByRole, queryByRole } = render(
      <MenuPrimitive.Root defaultOpen onOpenChange={onOpenChange}>
        <MenuPrimitive.Trigger>Open</MenuPrimitive.Trigger>
        <MenuPrimitive.Portal>
          <MenuPrimitive.Positioner>
            <MenuPrimitive.Popup>
              <MenuPrimitive.List>
                <MenuPrimitive.CheckboxGroup>
                  <MenuPrimitive.CheckboxItem value="a">
                    <MenuPrimitive.ItemText>A</MenuPrimitive.ItemText>
                  </MenuPrimitive.CheckboxItem>
                </MenuPrimitive.CheckboxGroup>
              </MenuPrimitive.List>
            </MenuPrimitive.Popup>
          </MenuPrimitive.Positioner>
        </MenuPrimitive.Portal>
      </MenuPrimitive.Root>,
    );
    fireEvent.click(getByRole("menuitemcheckbox", { name: "A" }));
    expect(queryByRole("menu")).not.toBeNull();
    expect(onOpenChange).not.toHaveBeenCalledWith(false);
  });
});
