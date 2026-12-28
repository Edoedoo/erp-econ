import { appLayout, componentLayout } from "../../registry/ui/layout";
import { params } from "../../../../../helper/paramsQuery";

export const initLayoutsCrmDashboard = {
  id: "crm_dashboard",
  module: "Crm",
  route: "/crm/dashboard",
  vt: params.vt,
  vtDefault: "kanban",
  view: "dashboard",
  layout: { ...appLayout, ...componentLayout },
};
export const initComponentCrmDashboard = {
  id: "crm_dashboard",
  route: "/crm/dashboard",
  vt: params.vt,
  vtDefault: "list",
  view: "dashboard",
  component: [],
};
