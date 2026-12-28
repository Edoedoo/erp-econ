import { params } from "../../../../helper/paramsQuery";

export const layoutsSetting = {
  id: "setting",
  module: "Setting",
  route: "/setting",
  vt: params.vt,
  vtDefault: "list",
  view: "",
  layout: {
    header: true,
    workspace: true,
    headerLeft: true,
    headerCenter: false,
    headerRight: false,
  },
};
