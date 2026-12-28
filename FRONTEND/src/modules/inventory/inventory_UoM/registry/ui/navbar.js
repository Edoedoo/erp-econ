import { params } from "../../../../../helper/paramsQuery";

export const componentNavbar = {
  navbarTitle: "Units of Measure",
  navbarBtnCrud: [
    {
      key: "create",
      label: "CREATE",
      action: () => (params.vt("form"), params.mode("create")),
      vt: [null, "list", "kanban"],
    },
    {
      key: "save",
      label: "SAVE",
      action: () => params.delete(),
      vt: "form",
    },
    {
      key: "discard",
      label: "DISCARD",
      action: () => params.delete(),
      vt: "form",
    },
  ],
};
