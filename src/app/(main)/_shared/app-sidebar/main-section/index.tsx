import { InboxIcon } from "@/components/icons/inbox-icon";
import { AppSidebar } from "../_shared";
import { TextSpacer } from "@/components/ui/text-spacer";
import { ViewfinderIcon } from "@/components/icons/viewfinder-icon";

export const AppSidebarMainSection = () => {
  return (
    <AppSidebar.Section>
      <AppSidebar.Item>
        <InboxIcon />
        <TextSpacer>Inbox</TextSpacer>
      </AppSidebar.Item>
      <AppSidebar.Item>
        <ViewfinderIcon />
        <TextSpacer>My issues</TextSpacer>
      </AppSidebar.Item>
    </AppSidebar.Section>
  );
};
