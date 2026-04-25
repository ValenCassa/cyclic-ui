import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AppSidebar } from "./_shared/app-sidebar";

export const Route = createFileRoute("/_main")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="w-full h-full overflow-hidden flex">
      <AppSidebar />
      <div className="flex-1 h-full py-2 pr-2  flex flex-col">
        <div className="bg-body overflow-hidden rounded-lg flex flex-col size-full shadow-body">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
