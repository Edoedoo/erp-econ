import { appLayout, componentLayout } from "../../registry/ui/layout";
import { params } from "../../../../../helper/paramsQuery";

export const initLayoutsInventaryDashboard = {
  id: "inventory_dashboard",
  module: "Inventory",
  route: "/inventory/dashboard",
  vt: params.vt,
  vtDefault: "kanban",
  view: "dashboard",
  layout: { ...appLayout, ...componentLayout },
};
export const initComponentInventaryDashboard = {
  id: "inventory_dashboard",
  route: "/inventory/dashboard",
  vt: params.vt,
  vtDefault: "kanban",
  view: "dashboard",
  component: {},
};
