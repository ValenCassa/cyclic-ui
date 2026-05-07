// @vitest-environment jsdom
import { fireEvent, render } from "@testing-library/react";
import { describe, expect, test, vi } from "vite-plus/test";
import { MenuPrimitive } from "../index";
import "./_setup";

function setQuery(input: HTMLInputElement, value: string) {
  const nativeSetter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    "value",
  )?.set;
  nativeSetter?.call(input, value);
  fireEvent.input(input, { target: { value } });
}

function nestedMenu({ onSelect = vi.fn() } = {}) {
  return render(
    <MenuPrimitive.Root defaultOpen>
      <MenuPrimitive.Trigger>Open</MenuPrimitive.Trigger>
      <MenuPrimitive.Portal>
        <MenuPrimitive.Positioner>
          <MenuPrimitive.Popup>
            <MenuPrimitive.Search />
            <MenuPrimitive.List>
              <MenuPrimitive.Item>
                <MenuPrimitive.ItemText>Profile</MenuPrimitive.ItemText>
              </MenuPrimitive.Item>
              <MenuPrimitive.Sub label="Settings" defaultOpen>
                <MenuPrimitive.SubTrigger>
                  <MenuPrimitive.ItemText>Settings</MenuPrimitive.ItemText>
                </MenuPrimitive.SubTrigger>
                <MenuPrimitive.Portal>
                  <MenuPrimitive.Positioner>
                    <MenuPrimitive.Popup>
                      <MenuPrimitive.List>
                        <MenuPrimitive.Item onSelect={onSelect}>
                          <MenuPrimitive.ItemText>Preferences</MenuPrimitive.ItemText>
                        </MenuPrimitive.Item>
                        <MenuPrimitive.Item>
                          <MenuPrimitive.ItemText>Notifications</MenuPrimitive.ItemText>
                        </MenuPrimitive.Item>
                      </MenuPrimitive.List>
                    </MenuPrimitive.Popup>
                  </MenuPrimitive.Positioner>
                </MenuPrimitive.Portal>
              </MenuPrimitive.Sub>
            </MenuPrimitive.List>
            <MenuPrimitive.SearchResults>
              {(d) => (
                <MenuPrimitive.SearchResult descriptor={d}>
                  <MenuPrimitive.ItemText>{d.displayLabel}</MenuPrimitive.ItemText>
                  <span data-testid="path">{d.path.join(" › ")}</span>
                </MenuPrimitive.SearchResult>
              )}
            </MenuPrimitive.SearchResults>
          </MenuPrimitive.Popup>
        </MenuPrimitive.Positioner>
      </MenuPrimitive.Portal>
    </MenuPrimitive.Root>,
  );
}

describe("Sub menus", () => {
  test("descendant items appear in the parent's flat search with a breadcrumb path", () => {
    const { getByRole, getAllByTestId } = nestedMenu();
    setQuery(getByRole("combobox") as HTMLInputElement, "preferences");
    const paths = getAllByTestId("path").map((p) => p.textContent);
    expect(paths).toContain("Settings");
  });

  test("typing the sub's label surfaces every item inside it", () => {
    // sub label is added to each descendant's searchTerms via the cascade,
    // so e.g. typing "settings" should match Preferences AND Notifications.
    const { getByRole, getAllByTestId } = nestedMenu();
    setQuery(getByRole("combobox") as HTMLInputElement, "settings");
    const paths = getAllByTestId("path").map((p) => p.textContent);
    expect(paths.length).toBeGreaterThanOrEqual(2);
    paths.forEach((p) => expect(p).toBe("Settings"));
  });

  test("clicking a flat sub-result fires the original sub item's onSelect", () => {
    const onSelect = vi.fn();
    const { getByRole, queryByRole, getAllByRole } = nestedMenu({ onSelect });
    setQuery(getByRole("combobox") as HTMLInputElement, "pref");
    const visible = getAllByRole("menuitem").filter((i) => i.closest("[hidden]") === null);
    fireEvent.click(visible[0]!);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(queryByRole("menu")).toBeNull();
  });
});
