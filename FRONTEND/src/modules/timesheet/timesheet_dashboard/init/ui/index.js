import { appLayout } from "../../registry/ui/layout";
import { componentLayout } from "../../registry/ui/layout";
import { params } from "../../../../../helper/paramsQuery";

export const initLayoutsTimesheetDashboard = {
  id: "timesheet_dashboard",
  module: "Timesheet",
  route: "/timesheet/dashboard",
  vt: params.vt,
  vtDefault: "kanban",
  view: "dashboard",
  layout: { ...appLayout, ...componentLayout },
};
export const initComponentTimesheetDashboard = {
  id: "timesheet_dashboard",
  route: "/timesheet/dashboard",
  vt: params.vt,
  vtDefault: "list",
  view: "dashboard",
  component: [],
};
