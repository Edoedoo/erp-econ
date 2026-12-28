import {
  appLayout,
  componentForm,
  componentLayout,
  formLayout,
} from "../../registry/ui/layout";
import { componentNavbar } from "../../registry/ui/navbar";
import { fieldsForm } from "../../registry/ui/fieldsForm";

export const initLayoutsInventaryUom = {
  id: "inventory_uom",
  module: "Inventory",
  title: "Units of Measure",
  route: "/inventory/uom",
  vtDefault: "list",
  view: "uom",
  layout: { ...appLayout, ...componentLayout },
};

export const initComponentNavbarUom = {
  id: "inventory_uom",
  route: "/inventory/uom",
  vtDefault: "list",
  view: "uom",
  component: componentNavbar,
};

export const initLayoutFormUom = {
  id: "inventory_uom",
  module: "Inventory",
  title: "Units of Measure",
  route: "/inventory/uom",
  vt: "form",
  layout: { ...formLayout, ...componentForm },
};

export const initFieldsFormUom = {
  id: "inventory_uom",
  module: "Inventory",
  title: "Units of Measure",
  route: "/inventory/uom",
  vt: "form",
  fields: { ...fieldsForm },
};
