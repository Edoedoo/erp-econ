import { appLayout } from "../../registry/ui/layout";
import { componentLayout } from "../../registry/ui/layout";
import { params } from "../../../../../helper/paramsQuery";

export const initLayoutsManufacturingDashboard = {
  id: "manufacturing_dashboard",
  module: "Manufacturing",
  route: "/manufacturing/dashboard",
  vt: params.vt,
  vtDefault: "kanban",
  view: "dashboard",
  layout: { ...appLayout, ...componentLayout },
};
export const initComponentManufacturingDashboard = {
  id: "manufacturing_dashboard",
  route: "/manufacturing/dashboard",
  vt: params.vt,
  vtDefault: "list",
  view: "dashboard",
  component: [],
};
