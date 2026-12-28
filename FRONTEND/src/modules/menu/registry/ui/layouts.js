import { params } from "../../../../helper/paramsQuery";

export const layoutsMenu = {
  id: "menu",
  module: "Menu",
  route: "/",
  vt: params.vt(),
  vtDefault: "appgrid",
  view: "",
  layout: {
    header: true,
    workspace: true,
    headerLeft: false,
    headerCenter: false,
    headerRight: true,
  },
};
