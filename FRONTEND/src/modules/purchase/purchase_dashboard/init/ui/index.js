import { params } from "../../../../../helper/paramsQuery";
import { appLayout, componentLayout } from "../../registry/ui/layout";

export const initLayoutsPurchaseDashboard = {
  id: "purchase_dashboard",
  module: "Purchase",
  route: "/purchase/dashboard",
  vt: params.vt,
  vtDefault: "kanban",
  view: "dashboard",
  layout: { ...appLayout, ...componentLayout },
};
export const initComponentPurchaseDashboard = {
  id: "purchase_dashboard",
  route: "/purchase/dashboard",
  vt: params.vt,
  vtDefault: "list",
  view: "dashboard",
  component: [],
};
