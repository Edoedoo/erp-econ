import { appLayout } from "../../registry/ui/layout";
import { componentLayout } from "../../registry/ui/layout";
import { params } from "../../../../../helper/paramsQuery";

export const initLayoutsEcommerceDashboard = {
  id: "ecommerce_dashboard",
  module: "Ecommerce",
  route: "/ecommerce/dashboard",
  vt: params.vt,
  vtDefault: "kanban",
  view: "dashboard",
  layout: { ...appLayout, ...componentLayout },
};
export const initComponentEcommerceDashboard = {
  id: "ecommerce_dashboard",
  route: "/ecommerce/dashboard",
  vt: params.vt,
  vtDefault: "list",
  view: "dashboard",
  component: [],
};
