import * as chrono from "chrono-node";
import { BellIcon } from "@/components/icons/bell-icon";
import { CalendarIcon } from "@/components/icons/calendar-icon";
import { ChevronDownIcon } from "@/components/icons/chevron-down-icon";
import { ComposeIcon } from "@/components/icons/compose-icon";
import { CycleIcon } from "@/components/icons/cycle-icon";
import { FilterIcon } from "@/components/icons/filter-icon";
import { InitiativeIcon } from "@/components/icons/initiative-icon";
import { ProjectIcon } from "@/components/icons/project-icon";
import { SearchIcon } from "@/components/icons/search-icon";
import { TeamIcon } from "@/components/icons/team-icon";
import { ViewIcon } from "@/components/icons/view-icon";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Menu } from "@/components/ui/menu";
import { AppSidebar } from "../_shared";

export const AppSidebarHeader = () => {
  return (
    <AppSidebar.Section className="flex items-center justify-between gap-3">
      <Menu.Root>
        <Menu.Trigger
          render={
            <Button.Root variant="ghost" size="md" className={"rounded-lg pl-[5px] pr-2 gap-0.5"}>
              <div className="flex items-center gap-1.5">
                <Avatar.Root size="md">
                  <Avatar.Image src="" />
                  <Avatar.Fallback>C</Avatar.Fallback>
                </Avatar.Root>
                <Button.Text className="text-lg text-base">Cyclic</Button.Text>
              </div>
              <ChevronDownIcon />
            </Button.Root>
          }
        />
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup className="min-w-[240px]">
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
                      // chrono only commits to one interpretation per parse,
                      // so a bare phrase like "2d" or "wed" yields a single
                      // (forward-leaning) result. To surface both past- and
                      // future-resolved candidates, parse three variants —
                      // the original query, "in <query>", and "<query> ago"
                      // — then dedupe by resolved day. Specific dates like
                      // "may 5" all collapse to the same day so the user
                      // sees one entry; ambiguous durations expand to two.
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
                          // Hook this up to the consumer's date setter.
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
                          {/* Custom composition: render-prop returns a
                              `<Menu.SearchResult>` with whatever JSX you
                              want inside. */}
                          <Menu.SearchResults>
                            {(d) => (
                              <Menu.SearchResult descriptor={d}>
                                {d.icon ? <Menu.ItemIcon>{d.icon}</Menu.ItemIcon> : null}
                                {d.path.length > 0 ? (
                                  <Menu.SearchResultPath path={d.path} />
                                ) : null}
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

      <div className="flex items-center gap-1">
        <IconButton.Root variant="ghost" size="md">
          <SearchIcon />
        </IconButton.Root>
        <IconButton.Root variant="base" size="md">
          <ComposeIcon />
        </IconButton.Root>
      </div>
    </AppSidebar.Section>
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
