/**
 * MenuPrimitive — unstyled, composable menu primitives.
 *
 * Built on top of `@floating-ui/react`. Implements:
 *   - root popup with trigger / portal / positioner / popup
 *   - keyboard navigation, typeahead, dismiss, focus management
 *   - groups, separator, group label
 *   - regular items (`<MenuPrimitive.Item>`)
 *   - single-select (`<MenuPrimitive.RadioGroup>` + `RadioItem`)
 *   - multi-select (`<MenuPrimitive.CheckboxGroup>` + `CheckboxItem`)
 *   - submenus (`<MenuPrimitive.Sub label="...">` + `SubTrigger`)
 *   - per-popup search (`<MenuPrimitive.Search>` + `Empty`) that fuzzy-matches
 *     items rendered anywhere beneath this popup, including nested submenus
 *
 * Items publish their search-display text via `<MenuPrimitive.ItemText>`,
 * and accept a `searchKeywords` prop for additional fuzzy-matchable terms.
 *
 * No styling is applied — every part exposes `data-*` attributes
 * (data-state, data-highlighted, data-selected, data-disabled,
 * data-popup-open) for the consumer to hook into.
 */
import { MenuRoot } from "./root";
import {
  MenuEmpty,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIcon,
  MenuItemText,
  MenuList,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuSearch,
  MenuSearchResult,
  MenuSearchResults,
  MenuSeparator,
  MenuTrigger,
} from "./parts";
import { MenuCheckboxGroup, MenuCheckboxItem, MenuRadioGroup, MenuRadioItem } from "./select";
import { MenuSub, MenuSubTrigger } from "./sub";

export const MenuPrimitive = {
  Root: MenuRoot,
  Trigger: MenuTrigger,
  Portal: MenuPortal,
  Positioner: MenuPositioner,
  Popup: MenuPopup,
  List: MenuList,
  Item: MenuItem,
  ItemText: MenuItemText,
  ItemIcon: MenuItemIcon,
  Group: MenuGroup,
  GroupLabel: MenuGroupLabel,
  Separator: MenuSeparator,
  Search: MenuSearch,
  SearchResults: MenuSearchResults,
  SearchResult: MenuSearchResult,
  Empty: MenuEmpty,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  CheckboxGroup: MenuCheckboxGroup,
  CheckboxItem: MenuCheckboxItem,
  Sub: MenuSub,
  SubTrigger: MenuSubTrigger,
};

export type { MenuComputedResult, MenuItemDescriptor } from "./context";
export type { MenuRootProps } from "./root";
export type {
  MenuTriggerProps,
  MenuPortalProps,
  MenuPositionerProps,
  MenuPopupProps,
  MenuListProps,
  MenuItemProps,
  MenuItemTextProps,
  MenuItemIconProps,
  MenuGroupProps,
  MenuGroupLabelProps,
  MenuSeparatorProps,
  MenuSearchProps,
  MenuSearchResultsProps,
  MenuSearchResultProps,
  MenuEmptyProps,
} from "./parts";
export type {
  MenuRadioGroupProps,
  MenuRadioItemProps,
  MenuCheckboxGroupProps,
  MenuCheckboxItemProps,
} from "./select";
export type { MenuSubProps, MenuSubTriggerProps } from "./sub";
