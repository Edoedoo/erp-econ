import { params } from "../../../../../helper/paramsQuery";
import {
  componentDataWorkspace,
  componentTheadWorkspace,
} from "../../../inventory_products/registry/core/workspace";

export const initComponentWorkspaceProducts = {
  id: "inventory_products",
  route: "/inventory/products",
  vt: params.vt,
  vtDefault: "list",
  view: "products",
  component: {
    thead: componentTheadWorkspace,
    data: componentDataWorkspace,
  },
};
