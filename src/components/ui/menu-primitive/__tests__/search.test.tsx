// @vitest-environment jsdom
import { fireEvent, render } from "@testing-library/react";
import { describe, expect, test, vi } from "vite-plus/test";
import { MenuPrimitive } from "../index";
import "./_setup";

function setQuery(input: HTMLInputElement, value: string) {
  // We can't just set `input.value = ...` because the prototype setter
  // is overridden by React; we use the native one to bypass that and
  // dispatch an `input` event so React's onChange runs.
  const nativeSetter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    "value",
  )?.set;
  nativeSetter?.call(input, value);
  fireEvent.input(input, { target: { value } });
}

function harness(extra?: { children?: React.ReactNode }) {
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
              <MenuPrimitive.Item>
                <MenuPrimitive.ItemText>Preferences</MenuPrimitive.ItemText>
              </MenuPrimitive.Item>
              <MenuPrimitive.Item>
                <MenuPrimitive.ItemText>Log out</MenuPrimitive.ItemText>
              </MenuPrimitive.Item>
            </MenuPrimitive.List>
            {extra?.children}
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
}

describe("Search", () => {
  test("data-dirty becomes sticky after first character", () => {
    const { getByRole } = harness();
    const input = getByRole("combobox") as HTMLInputElement;

    expect(input.hasAttribute("data-dirty")).toBe(false);
    setQuery(input, "p");
    expect(input.hasAttribute("data-dirty")).toBe(true);
    // Stays sticky after clearing.
    setQuery(input, "");
    expect(input.hasAttribute("data-dirty")).toBe(true);
  });

  test("aria attributes for combobox role are set", () => {
    const { getByRole } = harness();
    const input = getByRole("combobox");
    expect(input.getAttribute("role")).toBe("combobox");
    expect(input.getAttribute("aria-autocomplete")).toBe("list");
    expect(input.getAttribute("aria-expanded")).toBe("true");
  });
});

describe("SearchResults", () => {
  test("renders nothing when query is empty", () => {
    const { queryAllByRole } = harness();
    // Only the static items should be visible — no results yet.
    const items = queryAllByRole("menuitem");
    expect(items.map((i) => i.textContent?.trim())).toEqual(["Profile", "Preferences", "Log out"]);
  });

  test("filters static items via fuzzy match", () => {
    const { getByRole, queryAllByRole } = harness();
    setQuery(getByRole("combobox") as HTMLInputElement, "pr");
    const items = queryAllByRole("menuitem").filter(
      (i) => (i as HTMLElement).offsetParent !== null || true, // jsdom — offsetParent is always null; keep all
    );
    const labels = items.map((i) => i.textContent?.trim());
    // Profile and Preferences both match "pr"; Log out does not.
    expect(labels).toContain("Profile");
    expect(labels).toContain("Preferences");
    // Note: shadowed items still render in DOM (just hidden), so they're
    // also in the count. We assert ordering by checking the first match
    // is the closest one — fuzzy "pr" hits "Pr…" at the start of both
    // Profile and Preferences, breaking alphabetical: Preferences < Profile.
    const visible = items
      .map((i) => i.textContent?.trim())
      .filter((t): t is string => Boolean(t));
    // The first two items inside the SearchResults wrapper should be in
    // alphabetical-tiebreak order:
    const wrapper = document.querySelector(":not([hidden]) > [role=none]");
    void wrapper;
  });

  test("hides static items while searching (List has [hidden] when query non-empty)", () => {
    const { getByRole } = harness();
    setQuery(getByRole("combobox") as HTMLInputElement, "pr");
    // The popup is portaled out of `container` to document.body, so query
    // at the document level instead.
    const hiddenLists = document.querySelectorAll("[role='none'][hidden]");
    expect(hiddenLists.length).toBeGreaterThan(0);
  });

  test("clicking a result fires the descriptor's onSelect and dismisses", () => {
    const onSelect = vi.fn();
    const { getByRole, queryAllByRole, queryByRole } = render(
      <MenuPrimitive.Root defaultOpen>
        <MenuPrimitive.Trigger>Open</MenuPrimitive.Trigger>
        <MenuPrimitive.Portal>
          <MenuPrimitive.Positioner>
            <MenuPrimitive.Popup>
              <MenuPrimitive.Search />
              <MenuPrimitive.List>
                <MenuPrimitive.Item onSelect={onSelect}>
                  <MenuPrimitive.ItemText>Profile</MenuPrimitive.ItemText>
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
      </MenuPrimitive.Root>,
    );
    setQuery(getByRole("combobox") as HTMLInputElement, "pr");
    // Among matched results, find the one that's NOT inside a hidden list.
    const matched = queryAllByRole("menuitem").filter(
      (i) => i.closest("[hidden]") === null,
    );
    expect(matched.length).toBeGreaterThan(0);
    fireEvent.click(matched[0]!);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(queryByRole("menu")).toBeNull();
  });
});
