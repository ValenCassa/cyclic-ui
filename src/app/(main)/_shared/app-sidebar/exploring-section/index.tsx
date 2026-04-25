import { TextSpacer } from "@/components/ui/text-spacer";
import { AppSidebar } from "../_shared";
import { IssuesIcon } from "@/components/icons/issues-icon";
import { CycleIcon } from "@/components/icons/cycle-icon";
import { ProjectIcon } from "@/components/icons/project-icon";
import { ViewIcon } from "@/components/icons/view-icon";
import { TeamIcon } from "@/components/icons/team-icon";

export const AppSidebarExploringSection = () => {
  return (
    <AppSidebar.Section>
      <AppSidebar.Group>
        <AppSidebar.GroupTrigger>
          <TextSpacer>Exploring</TextSpacer>
          <AppSidebar.GroupTriggerIndicator />
        </AppSidebar.GroupTrigger>
        <AppSidebar.GroupContents>
          <AppSidebar.CollapsibleItem>
            <AppSidebar.CollapsibleItemTrigger>
              <TeamIcon className="text-blue-500" />
              <TextSpacer>Teamy</TextSpacer>
              <AppSidebar.GroupTriggerIndicator />
            </AppSidebar.CollapsibleItemTrigger>
            <AppSidebar.CollapsibleItemContents>
              <AppSidebar.Item>
                <IssuesIcon />
                <TextSpacer>Issues</TextSpacer>
              </AppSidebar.Item>
              <AppSidebar.Item>
                <CycleIcon />
                <TextSpacer>Cycles</TextSpacer>
              </AppSidebar.Item>
              <AppSidebar.ThreadedItem>
                <TextSpacer>Current</TextSpacer>
              </AppSidebar.ThreadedItem>
              <AppSidebar.ThreadedItem>
                <TextSpacer>Upcoming</TextSpacer>
              </AppSidebar.ThreadedItem>
              <AppSidebar.Item>
                <ProjectIcon />
                <TextSpacer>Projects</TextSpacer>
              </AppSidebar.Item>
              <AppSidebar.Item>
                <ViewIcon />
                <TextSpacer>Views</TextSpacer>
              </AppSidebar.Item>
            </AppSidebar.CollapsibleItemContents>
          </AppSidebar.CollapsibleItem>
        </AppSidebar.GroupContents>
      </AppSidebar.Group>
    </AppSidebar.Section>
  );
};
