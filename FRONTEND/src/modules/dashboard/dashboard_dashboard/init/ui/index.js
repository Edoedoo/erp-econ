import { appLayout } from "../../registry/ui/layout";
import { componentLayout } from "../../registry/ui/layout";
import { params } from "../../../../../helper/paramsQuery";

export const initLayoutsDashboardDashboard = {
  id: "dashboard_dashboard",
  module: "Dashboard",
  route: "/dashboard/dashboard",
  vt: params.vt,
  vtDefault: "kanban",
  view: "dashboard",
  layout: { ...appLayout, ...componentLayout },
};
export const initComponentDashboardDashboard = {
  id: "dashboard_dashboard",
  route: "/dashboard/dashboard",
  vt: params.vt,
  vtDefault: "list",
  view: "dashboard",
  component: [],
};
