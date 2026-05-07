import * as chrono from "chrono-node";
import type { ComponentProps, ReactElement } from "react";
import { BellIcon } from "@/components/icons/bell-icon";
import { CalendarIcon } from "@/components/icons/calendar-icon";
import { CycleIcon } from "@/components/icons/cycle-icon";
import { FilterIcon } from "@/components/icons/filter-icon";
import { InitiativeIcon } from "@/components/icons/initiative-icon";
import { ProjectIcon } from "@/components/icons/project-icon";
import { TeamIcon } from "@/components/icons/team-icon";
import { ViewIcon } from "@/components/icons/view-icon";
import { Menu } from "@/components/ui/menu";

/**
 * The Cyclic dropdown menu — Account / Settings / Workspace / Date.
 *
 * Used in two places: the sidebar header (where the trigger is the Cyclic
 * avatar) and the demo button on the index page (where the trigger is the
 * outlined "Menu" button). Pass whatever JSX you want as the trigger; it
 * gets wired into `Menu.Trigger`'s `render` prop.
 */
export const CyclicMenu = ({
  trigger,
  placement,
}: {
  trigger: ReactElement;
  /** Floating-UI placement for the root popup. Defaults to `bottom-start`. */
  placement?: ComponentProps<typeof Menu.Root>["placement"];
}) => {
  return (
    <Menu.Root placement={placement}>
      <Menu.Trigger render={trigger} />
      <Menu.Portal>
        <Menu.Positioner>
          <Menu.Popup className="min-w-[260px]">
            <Menu.Search />
            <Menu.SearchResults />
            <Menu.List>
              <Menu.Group>
                <Menu.Label>Account</Menu.Label>
                <Menu.Item>
                  <Menu.ItemMeta>
                    <Menu.ItemText>Profile</Menu.ItemText>
                    <Menu.ItemDescription>View and edit your profile</Menu.ItemDescription>
                  </Menu.ItemMeta>
                </Menu.Item>
                <Menu.Sub label="Settings">
                  <Menu.SubTrigger>
                    <Menu.ItemText>Settings</Menu.ItemText>
                  </Menu.SubTrigger>
                  <Menu.Portal>
                    <Menu.Positioner>
                      <Menu.Popup className="min-w-[200px]">
                        <Menu.Search visibility="hidden" />
                        <Menu.SearchResults />
                        <Menu.List>
                          <Menu.Item>
                            <Menu.ItemIcon>
                              <CycleIcon />
                            </Menu.ItemIcon>
                            <Menu.ItemText>Preferences</Menu.ItemText>
                          </Menu.Item>
                          <Menu.Item>
                            <Menu.ItemIcon>
                              <BellIcon />
                            </Menu.ItemIcon>
                            <Menu.ItemText>Notifications</Menu.ItemText>
                          </Menu.Item>
                          <Menu.Item>
                            <Menu.ItemIcon>
                              <ViewIcon />
                            </Menu.ItemIcon>
                            <Menu.ItemText>Appearance</Menu.ItemText>
                          </Menu.Item>
                          <Menu.Sub label="Workspace">
                            <Menu.SubTrigger>
                              <Menu.ItemIcon>
                                <TeamIcon />
                              </Menu.ItemIcon>
                              <Menu.ItemText>Workspace</Menu.ItemText>
                            </Menu.SubTrigger>
                            <Menu.Portal>
                              <Menu.Positioner>
                                <Menu.Popup className="min-w-[200px]">
                                  <Menu.Search visibility="hidden" />
                                  <Menu.SearchResults />
                                  <Menu.List>
                                    <Menu.Item>
                                      <Menu.ItemIcon>
                                        <InitiativeIcon />
                                      </Menu.ItemIcon>
                                      <Menu.ItemText>Initiatives</Menu.ItemText>
                                    </Menu.Item>
                                    <Menu.Item>
                                      <Menu.ItemIcon>
                                        <ProjectIcon />
                                      </Menu.ItemIcon>
                                      <Menu.ItemText>Projects</Menu.ItemText>
                                    </Menu.Item>
                                    <Menu.Item>
                                      <Menu.ItemIcon>
                                        <FilterIcon />
                                      </Menu.ItemIcon>
                                      <Menu.ItemText>Filters</Menu.ItemText>
                                    </Menu.Item>
                                  </Menu.List>
                                  <Menu.Empty />
                                </Menu.Popup>
                              </Menu.Positioner>
                            </Menu.Portal>
                          </Menu.Sub>
                        </Menu.List>
                        <Menu.Empty />
                      </Menu.Popup>
                    </Menu.Positioner>
                  </Menu.Portal>
                </Menu.Sub>
                <Menu.Sub
                  label="Date"
                  computeResults={(query) => {
                    const candidates = [query, `in ${query}`, `${query} ago`];
                    const seen = new Set<string>();
                    const dates: Date[] = [];
                    for (const q of candidates) {
                      const d = chrono.parseDate(q, new Date());
                      if (!d) continue;
                      const key = d.toISOString().slice(0, 10);
                      if (seen.has(key)) continue;
                      seen.add(key);
                      dates.push(d);
                    }
                    return dates.map((date) => ({
                      id: `date-${date.toISOString().slice(0, 10)}`,
                      displayLabel: formatDate(date),
                      onSelect: () => {
                        // eslint-disable-next-line no-console
                        console.log("Selected date:", date);
                      },
                      icon: <CalendarIcon />,
                    }));
                  }}
                >
                  <Menu.SubTrigger>
                    <Menu.ItemIcon>
                      <CalendarIcon />
                    </Menu.ItemIcon>
                    <Menu.ItemText>Date</Menu.ItemText>
                  </Menu.SubTrigger>
                  <Menu.Portal>
                    <Menu.Positioner>
                      <Menu.Popup className="min-w-[200px]">
                        <Menu.Search visibility="hidden" placeholder="e.g. 2 days ago" />
                        <Menu.SearchResults>
                          {(d) => (
                            <Menu.SearchResult descriptor={d}>
                              {d.icon ? <Menu.ItemIcon>{d.icon}</Menu.ItemIcon> : null}
                              {d.path.length > 0 ? <Menu.SearchResultPath path={d.path} /> : null}
                              <Menu.ItemText>{d.displayLabel}</Menu.ItemText>
                            </Menu.SearchResult>
                          )}
                        </Menu.SearchResults>
                        <Menu.List>
                          <Menu.Item>
                            <Menu.ItemText>Today</Menu.ItemText>
                          </Menu.Item>
                          <Menu.Item>
                            <Menu.ItemText>Tomorrow</Menu.ItemText>
                          </Menu.Item>
                          <Menu.Item>
                            <Menu.ItemText>Next week</Menu.ItemText>
                          </Menu.Item>
                        </Menu.List>
                        <Menu.Empty>Try "next friday" or "in 2 weeks"</Menu.Empty>
                      </Menu.Popup>
                    </Menu.Positioner>
                  </Menu.Portal>
                </Menu.Sub>
                <Menu.Item>
                  <Menu.ItemText>Log out</Menu.ItemText>
                </Menu.Item>
              </Menu.Group>
            </Menu.List>
            <Menu.Empty />
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
};

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
