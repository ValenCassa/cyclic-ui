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

describe("computeResults", () => {
  test("dynamic results from a Sub appear in the root's flat search with the breadcrumb cascade", () => {
    const { getByRole, getAllByRole } = render(
      <MenuPrimitive.Root defaultOpen>
        <MenuPrimitive.Trigger>Open</MenuPrimitive.Trigger>
        <MenuPrimitive.Portal>
          <MenuPrimitive.Positioner>
            <MenuPrimitive.Popup>
              <MenuPrimitive.Search />
              <MenuPrimitive.List>
                <MenuPrimitive.Sub
                  label="Date"
                  computeResults={(query) => {
                    if (!/^\d+ days?/.test(query)) return [];
                    return [
                      {
                        id: `dyn-${query}`,
                        displayLabel: `Computed: ${query}`,
                        onSelect: () => {},
                      },
                    ];
                  }}
                >
                  <MenuPrimitive.SubTrigger>
                    <MenuPrimitive.ItemText>Date</MenuPrimitive.ItemText>
                  </MenuPrimitive.SubTrigger>
                  <MenuPrimitive.Portal>
                    <MenuPrimitive.Positioner>
                      <MenuPrimitive.Popup>
                        <MenuPrimitive.List />
                      </MenuPrimitive.Popup>
                    </MenuPrimitive.Positioner>
                  </MenuPrimitive.Portal>
                </MenuPrimitive.Sub>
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
      </MenuPrimitive.Root>,
    );

    setQuery(getByRole("combobox") as HTMLInputElement, "2 days");
    const visible = getAllByRole("menuitem").filter((i) => i.closest("[hidden]") === null);
    expect(visible.some((i) => i.textContent?.includes("Computed: 2 days"))).toBe(true);
  });

  test("results re-compute when query changes and clean up when it clears", () => {
    const compute = vi.fn((query: string) => {
      if (!query.startsWith("@")) return [];
      return [
        {
          id: `mention-${query}`,
          displayLabel: query.slice(1),
          onSelect: () => {},
        },
      ];
    });

    const { getByRole, getAllByRole, queryAllByRole } = render(
      <MenuPrimitive.Root defaultOpen computeResults={compute}>
        <MenuPrimitive.Trigger>Open</MenuPrimitive.Trigger>
        <MenuPrimitive.Portal>
          <MenuPrimitive.Positioner>
            <MenuPrimitive.Popup>
              <MenuPrimitive.Search />
              <MenuPrimitive.List />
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
      </MenuPrimitive.Root>,
    );

    const input = getByRole("combobox") as HTMLInputElement;
    setQuery(input, "@valen");
    let visible = getAllByRole("menuitem").filter((i) => i.closest("[hidden]") === null);
    expect(visible.some((i) => i.textContent === "valen")).toBe(true);
    expect(compute).toHaveBeenCalledWith("@valen");

    setQuery(input, "");
    expect(queryAllByRole("menuitem").filter((i) => i.closest("[hidden]") === null)).toHaveLength(0);
  });
});
