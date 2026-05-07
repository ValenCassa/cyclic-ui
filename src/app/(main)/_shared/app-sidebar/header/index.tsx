import { ChevronDownIcon } from "@/components/icons/chevron-down-icon";
import { ComposeIcon } from "@/components/icons/compose-icon";
import { SearchIcon } from "@/components/icons/search-icon";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { AppSidebar } from "../_shared";
import { CyclicMenu } from "../../cyclic-menu";

export const AppSidebarHeader = () => {
  return (
    <AppSidebar.Section className="flex items-center justify-between gap-3">
      <CyclicMenu
        trigger={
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
