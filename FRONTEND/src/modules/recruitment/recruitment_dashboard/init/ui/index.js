import { appLayout } from "../../registry/ui/layout";
import { componentLayout } from "../../registry/ui/layout";
import { params } from "../../../../../helper/paramsQuery";

export const initLayoutsrecRuitmentDashboard = {
  id: "recruitment_dashboard",
  module: "Recruitment",
  route: "/recruitment/dashboard",
  vt: params.vt,
  vtDefault: "kanban",
  view: "dashboard",
  layout: { ...appLayout, ...componentLayout },
};
export const initComponentRecruitmentDashboard = {
  id: "recruitment_dashboard",
  route: "/recruitment/dashboard",
  vt: params.vt,
  vtDefault: "list",
  view: "dashboard",
  component: [],
};
