import { getUomDescription } from "./engine";
import { mergeDataWorkspace } from "./merge";

export const injectorDataWorkspace = () => {
  const data = mergeDataWorkspace();

  return data.map((item, _, array) => {
    const reference = array.find(
      (ref) => ref.category === item.category && ref.type === "reference"
    )?.uom;

    return {
      ...item,
      description: getUomDescription({
        ...item,
        reference,
      }),
    };
  });
};
