import { params } from "../../../../helper/paramsQuery";

export const layoutsCalendar = {
  id: "calendar",
  module: "Calendar",
  route: "/calendar",
  vt: params.vt,
  vtDefault: "kanban",
  view: "",
  layout: {
    header: true,
    workspace: true,
    headerLeft: true,
    headerCenter: false,
    headerRight: true,
  },
};
