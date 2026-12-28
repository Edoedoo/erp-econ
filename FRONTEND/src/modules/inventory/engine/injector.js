import { mergeInventory, mergeInventoryCore } from "./mergeInventory";
import { params } from "../../../helper/paramsQuery";

export const headerCenterInventory = [
  {
    key: "overview",
    label: "Overview",
    subMenuItem: [],
  },
  {
    key: "operations",
    label: "Operations",
    subMenuItem: [
      { key: "transfers", label: "Transfers" },
      { key: "receipts", label: "Receipts" },
      { key: "deliveryOrders", label: "Delivery Orders" },
      { key: "internalTransfers", label: "Internal Transfers" },
      { key: "manufacturing", label: "Manufacturing" },
      { key: "dropships", label: "Dropships" },
      { key: "batchTransfers", label: "Batch Transfers" },
      { key: "inventoryAdjustments", label: "Inventory Adjustments" },
      { key: "scrap", label: "Scrap" },
      { key: "replenishment", label: "Replenishment" },
    ],
  },
  {
    key: "products",
    label: "Products",
    subMenuItem: [
      { key: "products", label: "Products" },
      { key: "productVariants", label: "Product Variants" },
      { key: "lots", label: "Lots" },
      { key: "packages", label: "Packages" },
    ],
  },
  {
    key: "reporting",
    label: "Reporting",
    subMenuItem: [
      { key: "inventoryReport", label: "Inventory Report" },
      { key: "movesHistory", label: "Moves History" },
      { key: "movesAnalysis", label: "Moves Analysis" },
      { key: "forecastedInventory", label: "Forecasted Inventory" },
      { key: "inventoryValuation", label: "Inventory Valuation" },
      { key: "inventoryAging", label: "Inventory Aging" },
    ],
  },
  {
    key: "configuration",
    label: "Configuration",
    subMenuItem: [
      { key: "settings", label: "Settings" },
      { key: "warehouses", label: "Warehouses" },
      { key: "location", label: "Location" },
      { key: "warehouseManagement", label: "Warehouse Management" }, //rules, routes, operation types
      { key: "productCategories", label: "Product Categories" },
      { key: "attributes&variants", label: "Attributes & Variants" },
      { key: "productPackaging", label: "Product Packaging" },
      { key: "uom", label: "Units of Measure (UoM)" },
      { key: "reordingRules", label: "Reording Rules" },
    ],
  },
];

export const navbarViewInventory = () => {
  const subMenuItem = [];
  [...headerCenterInventory].forEach((item) => {
    subMenuItem.push(...item.subMenuItem);
  });
  return subMenuItem;
};

export const inventoryInjector = mergeInventory().map((item) => {
  const injected = {
    ...item,
    payload: {
      ...item.payload,
      ui: {
        ...item.payload.ui,
        header: {
          ...item.payload.ui.header,
          center: headerCenterInventory,
        },
        navbar: {
          ...item.payload.ui.navbar,
          viewInventory: navbarViewInventory(),
          params: params,
        },
      },
    },
  };
  return injected;
});

export const inventoryInjectorCore = mergeInventoryCore().map((item) => {
  const injected = {
    ...item,
  };
  return injected;
});
