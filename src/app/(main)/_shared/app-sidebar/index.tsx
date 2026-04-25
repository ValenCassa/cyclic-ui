import { AppSidebar as Primitive } from "./_shared";
import { AppSidebarHeader } from "./header";
import { AppSidebarMainSection } from "./main-section";
import { AppSidebarWorkspaceSection } from "./workspace-section";
import { AppSidebarExploringSection } from "./exploring-section";

export const AppSidebar = () => {
  return (
    <Primitive.Root>
      <Primitive.Viewport>
        <AppSidebarHeader />
        <AppSidebarMainSection />
        <AppSidebarWorkspaceSection />
        <AppSidebarExploringSection />
      </Primitive.Viewport>
    </Primitive.Root>
  );
};
