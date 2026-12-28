import { appLayout } from "../../registry/ui/layout";
import { componentLayout } from "../../registry/ui/layout";
import { params } from "../../../../../helper/paramsQuery";

export const initLayoutsSalesDashboard = {
  id: "sales_dashboard",
  module: "Sales",
  route: "/sales/dashboard",
  vt: params.vt,
  vtDefault: "kanban",
  view: "dashboard",
  layout: { ...appLayout, ...componentLayout },
};
export const initComponentSalesDashboard = {
  id: "sales_dashboard",
  route: "/sales/dashboard",
  vt: params.vt,
  vtDefault: "list",
  view: "dashboard",
  component: [],
};
