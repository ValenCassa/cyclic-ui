import { ChevronDownIcon } from "@/components/icons/chevron-down-icon";
import { ComposeIcon } from "@/components/icons/compose-icon";
import { SearchIcon } from "@/components/icons/search-icon";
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
          <Menu.Positioner align="start">
            <Menu.Popup className="min-w-[220px]">
              <Menu.Group>
                <Menu.Label>Account</Menu.Label>
                <Menu.List>
                  <Menu.Item>
                    <Menu.ItemMeta>
                      <Menu.ItemText>Profile</Menu.ItemText>
                      <Menu.ItemDescription>View and edit your profile</Menu.ItemDescription>
                    </Menu.ItemMeta>
                  </Menu.Item>
                  <Menu.SubMenu>
                    <Menu.SubMenuTrigger>
                      <Menu.ItemText>Settings</Menu.ItemText>
                    </Menu.SubMenuTrigger>
                    <Menu.Portal>
                      <Menu.SubMenuPositioner>
                        <Menu.Popup className="min-w-[200px]">
                          <Menu.List>
                            <Menu.Item>
                              <Menu.ItemText>Preferences</Menu.ItemText>
                            </Menu.Item>
                            <Menu.Item>
                              <Menu.ItemText>Notifications</Menu.ItemText>
                            </Menu.Item>
                            <Menu.Item>
                              <Menu.ItemText>Appearance</Menu.ItemText>
                            </Menu.Item>
                          </Menu.List>
                        </Menu.Popup>
                      </Menu.SubMenuPositioner>
                    </Menu.Portal>
                  </Menu.SubMenu>
                  <Menu.Item>
                    <Menu.ItemText>Log out</Menu.ItemText>
                  </Menu.Item>
                </Menu.List>
              </Menu.Group>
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
