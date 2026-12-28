import { initComponentInventaryDashboard } from "../../inventory_dashboard/init/ui";
import { initComponentWorkspaceProducts } from "../../inventory_products/init/core";
import { initComponentWorkspaceUom } from "../../inventory_UoM/init/core";

export const componentWorkspaceInventory = [
  initComponentWorkspaceProducts,
  initComponentWorkspaceUom,
  initComponentInventaryDashboard,
];
