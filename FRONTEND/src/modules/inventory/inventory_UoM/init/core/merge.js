import { schemaDataWorkspace } from "../../registry/core/schema";
import { dbDataWorkspace } from "../../registry/core/database";
import { componentDataWorkspace } from "../../registry/core/workspace";
import { getNextUomId } from "./engine";

export const mergeDataWorkspace = () => {
  const map = new Map();

  [...componentDataWorkspace, ...dbDataWorkspace].forEach((item) => {
    const id = item.id;
    map.set(id, {
      ...schemaDataWorkspace,
      ...map.get(id),
      ...item,
      id,
    });
  });

  return Array.from(map.values());
};
