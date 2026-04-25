import { ChevronDownIcon } from "@/components/icons/chevron-down-icon";
import { ComposeIcon } from "@/components/icons/compose-icon";
import { SearchIcon } from "@/components/icons/search-icon";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Menu } from "@/components/ui/menu";
import { TextSpacer } from "@/components/ui/text-spacer";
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
                <Menu.Label>
                  <TextSpacer>Account</TextSpacer>
                </Menu.Label>
                <Menu.List>
                  <Menu.Item>
                    <Menu.ItemMeta>
                      <Menu.ItemText>
                        <TextSpacer>Profile</TextSpacer>
                      </Menu.ItemText>
                      <Menu.ItemDescription>
                        <TextSpacer>View and edit your profile</TextSpacer>
                      </Menu.ItemDescription>
                    </Menu.ItemMeta>
                  </Menu.Item>
                  <Menu.Item>
                    <Menu.ItemText>
                      <TextSpacer>Settings</TextSpacer>
                    </Menu.ItemText>
                  </Menu.Item>
                  <Menu.Item>
                    <Menu.ItemText>
                      <TextSpacer>Log out</TextSpacer>
                    </Menu.ItemText>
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
