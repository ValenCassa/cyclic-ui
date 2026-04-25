import { TextSpacer } from "@/components/ui/text-spacer";
import { AppSidebar } from "../_shared";
import { InitiativeIcon } from "@/components/icons/initiative-icon";
import { ProjectIcon } from "@/components/icons/project-icon";
import { TeamIcon } from "@/components/icons/team-icon";
import { ViewIcon } from "@/components/icons/view-icon";

export const AppSidebarWorkspaceSection = () => {
  return (
    <AppSidebar.Section>
      <AppSidebar.Group>
        <AppSidebar.GroupTrigger>
          <TextSpacer>Workspace</TextSpacer>
          <AppSidebar.GroupTriggerIndicator />
        </AppSidebar.GroupTrigger>
        <AppSidebar.GroupContents>
          <AppSidebar.Item>
            <InitiativeIcon />
            <TextSpacer>Initiatives</TextSpacer>
          </AppSidebar.Item>
          <AppSidebar.Item>
            <ProjectIcon />
            <TextSpacer>Projects</TextSpacer>
          </AppSidebar.Item>
          <AppSidebar.Item>
            <TeamIcon />
            <TextSpacer>Teams</TextSpacer>
          </AppSidebar.Item>
          <AppSidebar.Item>
            <ViewIcon />
            <TextSpacer>Views</TextSpacer>
          </AppSidebar.Item>
        </AppSidebar.GroupContents>
      </AppSidebar.Group>
    </AppSidebar.Section>
  );
};
