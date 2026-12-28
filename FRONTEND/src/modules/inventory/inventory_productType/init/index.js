import { params } from "../../../../helper/paramsQuery";
import { inventoryProductTypeDefault } from "../registry/inventoryProductTypeDefault";

export const initInventaryProductType = {
  id: "inventory_productType",
  route: "/inventory",
  vt: params.vt,
  vtDefault: "list",
  view: "productType",
  payload: inventoryProductTypeDefault,
};
