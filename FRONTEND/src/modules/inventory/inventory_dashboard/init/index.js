import { params } from "../../../../helper/paramsQuery";
import {
  inventaryDashboardDefault,
  inventaryDashboardCore,
} from "../registry/inventaryDashboardDefault";

export const initInventaryDashboard = {
  id: "inventory_dashboard",
  route: "/inventory",
  vt: params.vt(),
  vtDefault: "kanban",
  view: "",
  payload: inventaryDashboardDefault,
};
export const initInventaryDashboardCore = {
  id: "inventory_dashboard",
  route: "/inventory",
  vt: params.vt(),
  vtDefault: "kanban",
  view: "",
  payload: inventaryDashboardCore,
};
