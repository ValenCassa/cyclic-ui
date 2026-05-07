import { BellIcon } from "@/components/icons/bell-icon";
import { ChevronDownIcon } from "@/components/icons/chevron-down-icon";
import { FilterIcon } from "@/components/icons/filter-icon";
import { SidebarRightIcon } from "@/components/icons/sidebar-right-icon";
import { SortIcon } from "@/components/icons/sort-icon";
import { TeamIcon } from "@/components/icons/team-icon";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { PageHeader } from "@/components/ui/page-header";
import { PillTabs } from "@/components/ui/pill-tabs";
import { createFileRoute } from "@tanstack/react-router";
import { CyclicMenu } from "./_shared/cyclic-menu";

export const Route = createFileRoute("/_main/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <PageHeader.Root>
        <Breadcrumb.Root>
          <Breadcrumb.Item>
            <TeamIcon className="text-blue-500" />
            <Button.Text>Teamy</Button.Text>
          </Breadcrumb.Item>
          <Breadcrumb.Separator />
          <Breadcrumb.Item>
            <Button.Text>Issues</Button.Text>
          </Breadcrumb.Item>
        </Breadcrumb.Root>
        <IconButton.Root variant="base">
          <BellIcon />
        </IconButton.Root>
      </PageHeader.Root>
      <PageHeader.Root>
        <PillTabs.Root defaultValue="all">
          <PillTabs.List>
            <PillTabs.Tab value="all">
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
        <PageHeader.Group>
          <IconButton.Root variant="base">
            <FilterIcon />
          </IconButton.Root>
          <IconButton.Root variant="base">
            <SortIcon />
          </IconButton.Root>
          <IconButton.Root variant="base">
            <SidebarRightIcon />
          </IconButton.Root>
        </PageHeader.Group>
      </PageHeader.Root>
      <div className="flex-1 flex items-center justify-center">
        <CyclicMenu
          placement="bottom"
          trigger={
            <Button.Root size="md">
              <Button.Text>Menu</Button.Text>
              <ChevronDownIcon />
            </Button.Root>
          }
        />
      </div>
    </>
  );
}
