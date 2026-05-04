import {
  createContext,
  type Dispatch,
  type MutableRefObject,
  type ReactNode,
  type SetStateAction,
  use,
} from "react";
import type { useFloating, useInteractions } from "@floating-ui/react";

export type MenuFloating = ReturnType<typeof useFloating>;
export type MenuInteractions = ReturnType<typeof useInteractions>;
/** Transition status — `"starting"` while entering, `"ending"` while leaving. */
export type MenuTransitionStatus = "starting" | "ending" | undefined;

/**
 * A leaf item descriptor (regular item, radio item, or checkbox item).
 * Items publish one of these to every ancestor Root so that search at any
 * level can surface matches from anywhere beneath it.
 */
export interface MenuItemDescriptor {
  id: string;
  /** Visible label rendered in flat search results. */
  displayLabel: string;
  /**
   * All terms the fuzzy matcher tries against the user's query.
   * Includes the visible text plus any user-supplied `searchKeywords`.
   */
  searchTerms: string[];
  /** Breadcrumb of `Menu.Sub` labels above the item, root-most first. */
  path: string[];
  /** Activate the item — used by flat search results. */
  onSelect: () => void;
  /** "regular" | "radio" | "checkbox" — used to render an indicator on flat results. */
  kind: "regular" | "radio" | "checkbox";
  /**
   * Optional icon node published by `<Menu.ItemIcon>` inside the item.
   * Flat search renderers can show this so search results visually match
   * the items as they appear in their original menu.
   */
  icon?: ReactNode;
  /** For radio/checkbox flat results — derived from group state. */
  selected?: boolean;
  /** Disabled flag (excluded from navigation). */
  disabled?: boolean;
}

export interface MenuRootContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  activeIndex: number | null;
  setActiveIndex: Dispatch<SetStateAction<number | null>>;
  /** Refs the popup's composite list reads for keyboard nav + typeahead. */
  elementsRef: MutableRefObject<Array<HTMLElement | null>>;
  labelsRef: MutableRefObject<Array<string | null>>;
  floating: MenuFloating;
  interactions: MenuInteractions;
  triggerProps: Record<string, unknown>;
  popupProps: Record<string, unknown>;
  getItemProps: MenuInteractions["getItemProps"];
  /** Search query for this popup. */
  query: string;
  setQuery: (q: string) => void;
  /** True while a `<Menu.Search>` is mounted in this popup. */
  hasSearch: boolean;
  setHasSearch: (v: boolean) => void;
  /** Aria id for the popup, used as activedescendant target during virtual focus. */
  popupId: string;
  /** True when this Root is a `Menu.Sub` instance. */
  isSub: boolean;
  /** Label of the Sub (only meaningful when isSub). Used as breadcrumb segment. */
  subLabel: string | null;
  /** FloatingTree node id. */
  nodeId: string | undefined;
  /** Parent Root, if any. Used to propagate descriptors up the chain. */
  parent: MenuRootContextValue | null;
  /**
   * Register a leaf item descriptor with this Root. The Root stores it,
   * and (if it's a Sub) forwards it to the parent with its own subLabel
   * prepended to the descriptor's path.
   */
  registerDescriptor: (d: MenuItemDescriptor) => () => void;
  /** Live list of descriptors registered at this Root (incl. descendants). */
  descriptors: MenuItemDescriptor[];
  /**
   * Transition status driven by floating-ui's `useTransitionStatus`.
   * Consumers (Popup) translate this into `data-starting-style` /
   * `data-ending-style` to drive enter/exit animations.
   */
  transitionStatus: MenuTransitionStatus;
  /**
   * `transform-origin` value computed from the resolved floating placement
   * (e.g. when the menu lands on `bottom-start`, origin is `top left`).
   * Used for scale-from-anchor entrance animations.
   */
  transformOrigin: string;
}

export const MenuRootContext = createContext<MenuRootContextValue | null>(null);

export function useMenuRootContext(optional?: false): MenuRootContextValue;
export function useMenuRootContext(optional: true): MenuRootContextValue | null;
export function useMenuRootContext(optional = false) {
  const ctx = use(MenuRootContext);
  if (!ctx && !optional) {
    throw new Error("Menu parts must be rendered inside <Menu.Root>");
  }
  return ctx;
}

/* ---------- Computed (dynamic) results ---------- */
/**
 * Shape returned by a `computeResults` callback. Subset of MenuItemDescriptor
 * — the registration plumbing is added by the consumer of this type.
 */
export interface MenuComputedResult {
  id: string;
  displayLabel: string;
  /**
   * Extra search terms; the user's query is automatically included so the
   * fuzzy matcher always matches the result that produced it.
   */
  searchTerms?: string[];
  onSelect: () => void;
  icon?: ReactNode;
  kind?: "regular" | "radio" | "checkbox";
  selected?: boolean;
  disabled?: boolean;
}

/* ---------- List ---------- */
/**
 * Provided by `MenuList`. While the list is in *search mode*, the original
 * children are kept mounted (so descriptors stay registered) but pushed
 * into a sandbox FloatingList that nobody navigates. Items inside that
 * sandbox set `inShadow=true` and use it to skip `data-highlighted` /
 * `tabIndex` logic — otherwise the shadow item at index N would appear
 * "active" whenever the flat result at index N was navigated to.
 */
export interface MenuListContextValue {
  inShadow: boolean;
}
export const MenuListContext = createContext<MenuListContextValue>({ inShadow: false });

/* ---------- Item ---------- */
export interface MenuItemContextValue {
  /**
   * Called by `<Menu.ItemText>` to publish its text content to the
   * enclosing Item, which uses it as the descriptor's display label
   * and primary search term.
   */
  setDisplayLabel: (label: string) => void;
  /**
   * Called by `<Menu.ItemIcon>` to publish its icon node to the enclosing
   * Item, which forwards it on the descriptor so search results can render
   * it alongside the label.
   */
  setIcon: (icon: ReactNode) => void;
}
export const MenuItemContext = createContext<MenuItemContextValue | null>(null);

/* ---------- RadioGroup ---------- */
export interface MenuRadioGroupContextValue {
  value: string | null;
  setValue: (value: string) => void;
  closeOnSelect: boolean;
}
export const MenuRadioGroupContext = createContext<MenuRadioGroupContextValue | null>(null);

/* ---------- CheckboxGroup ---------- */
export interface MenuCheckboxGroupContextValue {
  value: string[];
  toggle: (value: string) => void;
}
export const MenuCheckboxGroupContext = createContext<MenuCheckboxGroupContextValue | null>(null);
