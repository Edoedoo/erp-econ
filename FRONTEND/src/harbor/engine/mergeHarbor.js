import {
  harborComponentNavbarRegistry,
  harborComponentWorkspaceRegistry,
  harborLayoutRegistry,
} from "../registry/ui/harborRegistry";
import { schemaLayoutRegistry } from "../registry/ui/schemaRegistry";
import { schemaComponentRegistry } from "../registry/ui/schemaRegistry";

export const mergeLayout = () => {
  const map = new Map();
  harborLayoutRegistry.forEach((item) => {
    map.set(item.id, {
      ...schemaLayoutRegistry,
      ...map.get(item.id),
      ...item,
    });
  });
  return Array.from(map.values());
};
export const mergeComponentWorkspace = () => {
  const map = new Map();

  harborComponentWorkspaceRegistry.forEach((item) => {
    map.set(item.id, {
      ...schemaComponentRegistry,
      ...map.get(item.id),
      ...item,
    });
  });

  return Array.from(map.values());
};
export const mergeComponentNavbar = () => {
  const map = new Map();
  harborComponentNavbarRegistry.forEach((item) => {
    map.set(item.id, {
      ...schemaComponentRegistry,
      ...map.get(item.id),
      ...item,
    });
  });
  return Array.from(map.values());
};

// import {
//   dbHarborRegistry,
//   dbHarborRegistryCore,
// } from "../registry/dbHarborRegistry";
// import {
//   schemaHarborRegistry,
//   schemaHarborRegistryCore,
// } from "../registry/schemaHarborRegistry";

// export const mergeHarbor = () => {
//   const map = new Map();

//   [...harborRegistry, ...dbHarborRegistry].forEach((item) => {
//     map.set(item.id, {
//       ...schemaHarborRegistry,
//       ...map.get(item.id),
//       ...item,
//     });
//   });
//   return Array.from(map.values());
// };
