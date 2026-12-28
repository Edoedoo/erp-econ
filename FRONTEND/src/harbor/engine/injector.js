// import { mergeHarbor } from "./mergeHarbor";
// import { handleCloseDropdownOutside } from "../../helper/dropdown/dropdownEngine";
// import { handleShowDropdown } from "../../helper/dropdown/dropdownEngine";
// import { handleShowSelected } from "../../helper/selected/selectedEngine";
// import { params } from "../../helper/paramsQuery";
// import { engineRoute } from "../../helper/route/actionRouteGlobal";

// export const injector = mergeHarbor().map((item) => {
//   const injected = {
//     ...item,
//     actDropdownOutside: handleCloseDropdownOutside,
//     actDropdown: handleShowDropdown,
//     actSelected: handleShowSelected,
//     vt: params.vt,
//     payload: {
//       ...item.payload,
//       ui: {
//         ...item.payload.ui,
//         header: {
//           ...item.payload.ui.header,
//           left: item.route,
//           goPath: (path, view) => {
//             engineRoute({ path: path });
//             params.view(view);
//           },
//         },
//       },
//     },
//   };
//   return injected;
// });
