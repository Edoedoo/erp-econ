import { appLayout } from "../../registry/ui/layout";
import { componentLayout } from "../../registry/ui/layout";
import { params } from "../../../../../helper/paramsQuery";

export const initLayoutsDocumentDashboard = {
  id: "document_dashboard",
  module: "Document",
  route: "/document/dashboard",
  vt: params.vt,
  vtDefault: "kanban",
  view: "dashboard",
  layout: { ...appLayout, ...componentLayout },
};
export const initComponentDocumentDashboard = {
  id: "document_dashboard",
  route: "/document/dashboard",
  vt: params.vt,
  vtDefault: "list",
  view: "dashboard",
  component: [],
};
