/**
 * Shared test fixtures for `MenuPrimitive`.
 *
 * Most tests render a small "harness" menu and then drive it with
 * Testing Library + userEvent. The harness covers the common shape we
 * use elsewhere (Trigger → Portal → Positioner → Popup → List + items)
 * and exposes spies on the consumer side so individual tests can assert
 * onSelect / onOpenChange firing without re-stubbing in every file.
 */
import { type ReactNode } from "react";
import { cleanup, render } from "@testing-library/react";
import { afterEach, vi } from "vite-plus/test";
import { MenuPrimitive } from "../index";

// Vitest with `@testing-library/react` only auto-cleans when `globals: true`
// is set. The vite-plus test runner doesn't enable globals by default, so
// we register cleanup manually to keep DOM between tests isolated.
afterEach(() => cleanup());

export function renderMenu(options: {
  children?: ReactNode;
  trigger?: ReactNode;
  defaultOpen?: boolean;
} = {}) {
  const onOpenChange = vi.fn();
  const result = render(
    <MenuPrimitive.Root defaultOpen={options.defaultOpen} onOpenChange={onOpenChange}>
      <MenuPrimitive.Trigger>{options.trigger ?? "Open"}</MenuPrimitive.Trigger>
      <MenuPrimitive.Portal>
        <MenuPrimitive.Positioner>
          <MenuPrimitive.Popup>{options.children}</MenuPrimitive.Popup>
        </MenuPrimitive.Positioner>
      </MenuPrimitive.Portal>
    </MenuPrimitive.Root>,
  );
  return { ...result, onOpenChange };
}

/** Wait one paint frame — enough for the `starting` → `idle` transition flip. */
export function nextFrame(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}
