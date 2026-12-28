import { initLayoutsInventaryDashboard } from "../../inventory_dashboard/init/ui";
import {
  initComponentNavbarProducts,
  initLayoutsInventaryProducts,
} from "../../inventory_products/init/ui";
import {
  initComponentNavbarUom,
  initFieldsFormUom,
  initLayoutFormUom,
  initLayoutsInventaryUom,
} from "../../inventory_UoM/init/ui";
export const layoutsInventory = [
  initLayoutsInventaryDashboard,
  initLayoutsInventaryProducts,
  initLayoutsInventaryUom,
];
export const componentNavbarInventory = [
  initComponentNavbarUom,
  initComponentNavbarProducts,
];

export const layoutFormInventory = [initLayoutFormUom];

export const fieldsFormInventory = [initFieldsFormUom];
