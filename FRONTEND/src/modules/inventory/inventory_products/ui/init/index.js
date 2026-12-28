import { params } from "../../../../../helper/paramsQuery";
import { layoutComponent, layoutUi } from "../../registry/ui/layout";

export const initUiProducts = {
  header: {
    left: [],
    center: [],
    right: [],
  },
  navbar: {
    title: true,
    search: true,
    btnCrud: {
      display: true,
      item: [
        {
          id: "new",
          label: "+ NEW",
          visibility: () => (params.vt() !== "form" ? true : false),
          behavior: () => params.vt("form"),
        },
        {
          id: "save",
          label: "SAVE",
          visibility: () => (params.vt() === "form" ? true : false),
          behavior: () => params.vt("delete"),
        },
        {
          id: "discard",
          label: "DISCARD",
          visibility: () => (params.vt() === "form" ? true : false),
          behavior: () => params.vt("delete"),
        },
      ],
    },
    export: true,
    btnAction: {
      display: true,
      item: [
        {
          id: "checkAvailability",
          label: "Check Availability",
        },
        {
          id: "setQuantities",
          label: "Set Quantities",
        },
        {
          id: "validate",
          label: "Validate",
        },
      ],
    },
    selected: {
      display: true,
    },
    btnVt: {
      display: true,
      item: [
        {
          id: "list",
          tooltip: "view as list",
        },
        {
          id: "kanban",
          tooltip: "view as kanban",
        },
      ],
    },
  },
  workspace: [
    {
      key: "inventory",
      identity: [],
      action: [],
      content: [],
      realtime: [],
      dropdown: [],
    },
  ],
};

export const initUiProduct = {
  id: "inventory_products",
  route: "/inventory",
  vt: params.vt,
  view: "products",
  payload: { layoutUi, layoutComponent },
};
