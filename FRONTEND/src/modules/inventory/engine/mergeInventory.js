import {
  schemaInventoryRegistry,
  schemaInventoryRegistryCore,
} from "../registry/schemaInventoryRegistry";
import {
  inventoryRegistry,
  inventoryRegistryCore,
} from "../registry/inventoryRegistry";

export const mergeInventory = () => {
  const map = new Map();

  [...inventoryRegistry].forEach((item) => {
    map.set(item.id, {
      ...schemaInventoryRegistry,
      ...map.get(item.id),
      ...item,
    });
  });
  return Array.from(map.values());
};

export const mergeInventoryCore = () => {
  const map = new Map();

  [...inventoryRegistryCore].forEach((item) => {
    map.set(item.id, {
      ...schemaInventoryRegistryCore,
      ...map.get(item.id),
      ...item,
    });
  });
  return Array.from(map.values());
};
