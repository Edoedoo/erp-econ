import { params } from "../../../../../helper/paramsQuery";
import { getUomDescription } from "../../init/core/engine";

export const fieldsForm = {
  modeForm: params.mode,
  statusBarForm: [],
  column1: [
    {
      key: "uom",
      label: "Unit of Measure",
      typeInput: "text",
      placeholder: "e.g. Units",
      defaultValue: "",
    },
    {
      key: "category",
      label: "Category UoM",
      typeInput: "select",
      defaultValue: "",
      options: [
        { label: "working time", value: "working time" },
        { label: "weight", value: "weight" },
        { label: "unit", value: "unit" },
        { label: "length", value: "length" },
        { label: "volume", value: "volume" },
      ],
    },

    {
      key: "type",
      label: "Type UoM",
      typeInput: "radio",
      defaultValue: "equal",
      options: [
        { label: "Reference", value: "reference" },
        { label: "Equal", value: "equal" },
        { label: "Smaller", value: "smaller" },
        { label: "Bigger", value: "bigger" },
      ],
    },
  ],
  column2: [
    {
      key: "ratio",
      label: "Ratio",
      typeInput: "number",
      min: 0,
      step: "any",
      defaultValue: 1,
    },
    {
      key: "active",
      label: "Active",
      typeInput: "checkbox",
      defaultValue: true,
    },
    {
      key: "roundingPrecision",
      label: "Rounding Precision",
      typeInput: "number",
      defaultValue: 0,
    },
  ],
  description: getUomDescription,
};
