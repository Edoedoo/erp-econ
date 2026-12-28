import { dbDataWorkspace } from "../../registry/core/database";
import { componentDataWorkspace } from "../../registry/core/workspace";

export const getNextUomId = (usedIds = []) => {
  const data = [
    ...dbDataWorkspace,
    ...componentDataWorkspace,
    ...usedIds.map((id) => ({ id })),
  ];

  const lastId = data.reduce((max, item) => {
    const match = item.id?.match(/^uom-(\d+)$/);

    if (!match) return max;

    return Math.max(max, Number(match[1]));
  }, 0);

  return `uom-${String(lastId + 1).padStart(3, "0")}`;
};
export const getUomDescription = ({ uom, type, ratio, reference }) => {
  if (type === "reference") {
    return `1 ${uom} is the reference unit.`;
  }

  if (type === "bigger") {
    return `1 ${uom} = ${ratio.toLocaleString("id-ID")} ${reference} .`;
  }

  if (type === "smaller") {
    return `1 ${reference}  = ${ratio.toLocaleString("id-ID")} ${uom} .`;
  }

  if (type === "equal") {
    return `1 ${uom}  = 1 ${reference} .`;
  }

  return "";
};
