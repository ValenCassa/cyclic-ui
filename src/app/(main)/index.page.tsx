import { BellIcon } from "@/components/icons/bell-icon";
import { IssuesIcon } from "@/components/icons/issues-icon";
import { TeamIcon } from "@/components/icons/team-icon";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Page } from "@/components/ui/page";
import { PillTabs } from "@/components/ui/pill-tabs";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_main/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <Page.Header>
        <Breadcrumb.Root>
          <Breadcrumb.Item>
            <TeamIcon className="text-blue-500" />
            <Button.Text>Teamy</Button.Text>
          </Breadcrumb.Item>
          <Breadcrumb.Separator />
          <Breadcrumb.Item>
            <IssuesIcon />
            <Button.Text>Issues</Button.Text>
          </Breadcrumb.Item>
        </Breadcrumb.Root>
        <IconButton.Root variant="base">
          <BellIcon />
        </IconButton.Root>
      </Page.Header>
      <Page.Header>
        <PillTabs.Root defaultValue="all">
          <PillTabs.List>
            <PillTabs.Tab value="all">
              <IssuesIcon />
              <PillTabs.Text>All issues</PillTabs.Text>
            </PillTabs.Tab>
            <PillTabs.Tab value="active">
              <PillTabs.Text>Active</PillTabs.Text>
            </PillTabs.Tab>
            <PillTabs.Tab value="backlog">
              <PillTabs.Text>Backlog</PillTabs.Text>
            </PillTabs.Tab>
          </PillTabs.List>
        </PillTabs.Root>
      </Page.Header>
    </>
  );
}
