import { params } from "../../../../../helper/paramsQuery";
import { componentTheadWorkspace } from "../../registry/core/workspace";
import { injectorDataWorkspace } from "./injector";
export const initComponentWorkspaceUom = {
  id: "inventory_uom",
  route: "/inventory/uom",
  vt: params.vt,
  vtDefault: "list",
  view: "uom",
  component: {
    thead: componentTheadWorkspace,
    data: injectorDataWorkspace(),
  },
};
