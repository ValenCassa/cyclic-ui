import { index, layout, rootRoute } from "@tanstack/virtual-file-routes";

export const routes = rootRoute("__root.tsx", [
  layout("_main", "(main)/(main).layout.tsx", [index("(main)/index.page.tsx")]),
]);
