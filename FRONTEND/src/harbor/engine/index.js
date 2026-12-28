// import {
//   resolveHarbor,
//   resolveHarborCore,
//   resolveUiHarbor,

// } from "./resolveHarbor";
import {
  resolveLayoutHarbor,
  resolveComponentWorkspaceHarbor,
  resolveComponentHeaderHarbor,
  resolveComponentNavbarHarbor,
  resolveLayoutFormHarbor,
  resolveFieldsFormHarbor,
} from "./resolveHarbor";
import { engineRoute } from "../../helper/route/actionRouteGlobal";
import { params } from "../../helper/paramsQuery";

const listeners = new Set();
window.addEventListener("popstate", () => {
  listeners.forEach((listener) => listener());
});

export const engineLayoutHarbor = () => {
  return {
    getState() {
      return resolveLayoutHarbor();
    },

    subscribe(listener) {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
  };
};

export const engineComponentWorkspaceHarbor = () => {
  return {
    getState() {
      return resolveComponentWorkspaceHarbor();
    },

    subscribe(listener) {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
  };
};
export const engineComponentNavbarHarbor = () => {
  return {
    getState() {
      return resolveComponentNavbarHarbor();
    },

    subscribe(listener) {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
  };
};

export const engineGoPath = () => {
  const goPath = (path, vt) => {
    engineRoute({ path: path });
    params.vt(vt);
  };
  return {
    getState() {
      return goPath;
    },

    subscribe(listener) {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
  };
};

export const engineComponentHeaderHarbor = () => {
  return {
    getState() {
      return resolveComponentHeaderHarbor();
    },

    subscribe(listener) {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
  };
};

export const engineLayoutFormHarbor = () => {
  return {
    getState() {
      return resolveLayoutFormHarbor();
    },

    subscribe(listener) {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
  };
};

export const engineFieldsFormHarbor = () => {
  return {
    getState() {
      return resolveFieldsFormHarbor();
    },

    subscribe(listener) {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
  };
};
// export const engineHarborCore = () => {
//   return {
//     getState() {
//       return resolveHarborCore();
//     },

//     subscribe(listener) {
//       listeners.add(listener);

//       return () => {
//         listeners.delete(listener);
//       };
//     },
//   };
// };

// export const engineUiHarbor = () => {
//   return {
//     getState() {
//       return resolveUiHarbor();
//     },

//     subscribe(listener) {
//       listeners.add(listener);

//       return () => {
//         listeners.delete(listener);
//       };
//     },
//   };
// };
