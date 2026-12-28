import { initCoreDashboard } from "../core/init";
import { initUiDashboard } from "../ui/init";

export const inventaryDashboardDefault = {
  ui: initUiDashboard,
  core: {},
};

export const inventaryDashboardCore = {
  core: initCoreDashboard,
};
