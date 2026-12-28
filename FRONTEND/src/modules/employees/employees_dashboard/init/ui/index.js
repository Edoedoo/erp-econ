import { appLayout, componentLayout } from "../../registry/ui/layout";
import { params } from "../../../../../helper/paramsQuery";

export const initLayoutsEmployeesDashboard = {
  id: "employees_dashboard",
  module: "Employees",
  route: "/employees/dashboard",
  vt: params.vt,
  vtDefault: "kanban",
  view: "dashboard",
  layout: { ...appLayout, ...componentLayout },
};
export const initComponentEmployeesDashboard = {
  id: "employees_dashboard",
  route: "/employees/dashboard",
  vt: params.vt,
  vtDefault: "list",
  view: "dashboard",
  component: [],
};
