import { index, rootRoute, route } from "@tanstack/virtual-file-routes";

export const routes = rootRoute("__root.tsx", [route("/", [index("(main)/index.page.tsx")])]);
