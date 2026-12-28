import { appLayout, componentLayout } from "../../registry/ui/layout";
import { params } from "../../../../../helper/paramsQuery";
import { componentNavbar } from "../../registry/ui/navbar";

export const initLayoutsInventaryProducts = {
  id: "inventory_products",
  module: "Inventory",
  route: "/inventory/products",
  vt: params.vt(),
  vtDefault: "list",
  view: "products",
  layout: { ...appLayout, ...componentLayout },
};
export const initComponentNavbarProducts = {
  id: "inventory_products",
  route: "/inventory/products",
  vt: params.vt(),
  vtDefault: "list",
  view: "products",
  component: componentNavbar,
};

// export const initLayoutFormProducts = {
//   id: "inventory_uom",
//   module: "Inventory",
//   title: "Units of Measure",
//   route: "/inventory/uom",
//   vt: "form",
//   layout: { ...formLayout, ...componentForm },
// };

// export const initFieldsFormProducts = {
//   id: "inventory_uom",
//   module: "Inventory",
//   title: "Units of Measure",
//   route: "/inventory/uom",
//   vt: "form",
//   fields: { ...fieldsForm },
// };
