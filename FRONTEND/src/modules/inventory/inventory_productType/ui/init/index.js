import { params } from "../../../../../helper/paramsQuery";

export const initUiProductType = {
  header: {
    left: [],
    center: [],
    right: [],
  },
  navbar: {
    title: true,
    search: false,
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
    export: false,
    btnAction: {
      display: false,
    },
    selected: {
      display: false,
    },
    btnVt: {
      display: false,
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
