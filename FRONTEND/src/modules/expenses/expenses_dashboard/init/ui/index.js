import { appLayout, componentLayout } from "../../registry/ui/layout";
import { params } from "../../../../../helper/paramsQuery";

export const initLayoutsExpensesDashboard = {
  id: "expenses_dashboard",
  module: "Expenses",
  route: "/expenses/dashboard",
  vt: params.vt,
  vtDefault: "kanban",
  view: "dashboard",
  layout: { ...appLayout, ...componentLayout },
};
export const initComponentExpensesDashboard = {
  id: "expenses_dashboard",
  route: "/expenses/dashboard",
  vt: params.vt,
  vtDefault: "list",
  view: "dashboard",
  component: [],
};
