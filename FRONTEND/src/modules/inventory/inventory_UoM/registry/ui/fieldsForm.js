import { params } from "../../../../../helper/paramsQuery";
import { getUomDescription } from "../../init/core/engine";

export const fieldsForm = {
  modeForm: params.mode,
  statusBarForm: [],
  column1: [
    {
      key: "uomName",
      label: "Unit of Measure",
      typeInput: "text",
      placeholder: "e.g. Units",
      defaultValue: "",
    },
    {
      key: "categoryUom",
      label: "Category UoM",
      typeInput: "select",
      defaultValue: "",
      options: [
        { label: "Quantity", value: "qty" },
        { label: "Weight", value: "weight" },
      ],
    },

    {
      key: "typeUom",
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
      key: "ratioUom",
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
