import { params } from "../../../../helper/paramsQuery";

export const layoutsconfiguration = {
  id: "configuration",
  module: "Configuration",
  route: "/configuration",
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
