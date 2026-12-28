import { appLayout } from "../../registry/ui/layout";
import { componentLayout } from "../../registry/ui/layout";
import { params } from "../../../../../helper/paramsQuery";

export const initLayoutsAccountingDashboard = {
  id: "accounting_dashboard",
  module: "Accounting",
  route: "/accounting/dashboard",
  vt: params.vt(),
  vtDefault: "kanban",
  view: "dashboard",
  layout: { ...appLayout, ...componentLayout },
};
export const initComponentAccountingDashboard = {
  id: "accounting_dashboard",
  route: "/accounting/dashboard",
  vt: params.vt(),
  vtDefault: "list",
  view: "dashboard",
  component: [],
};
