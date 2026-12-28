export const headerCenterManufacturing = {
  id: "manufacturing",
  route: "/manufacturing",
  component: [
    {
      key: "overview",
      label: "Overview",
      subMenuItem: [],
    },
    {
      key: "operations",
      label: "Operations",
      subMenuItem: [
        { key: "manufacturingOrders", label: "Manufacturing Orders" },
        { key: "workOrders", label: "Work Orders" },
        { key: "unbuildOrders", label: "Unbuild Orders" },
        { key: "scrap", label: "Scrap" },
      ],
    },
    {
      key: "products",
      label: "Products",
      subMenuItem: [
        { key: "products", label: "Products" },
        { key: "billsOfMaterials", label: "Bills of Materials" },
        { key: "productVariants", label: "Product Variants" },
      ],
    },
    {
      key: "planning",
      label: "Planning",
      subMenuItem: [
        { key: "workCenterPlanning", label: "Work Center Planning" },
        { key: "productionPlanning", label: "Production Planning" },
      ],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [
        { key: "productionAnalysis", label: "Production Analysis" },
        { key: "workCenterAnalysis", label: "Work Center Analysis" },
        {
          key: "overallEquipmentEffectiveness",
          label: "Overall Equipment Effectiveness",
        },
      ],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [
        { key: "settings", label: "Settings" },
        { key: "workCenters", label: "Work Centers" },
        { key: "workCenterTags", label: "Work Center Tags" },
        { key: "operationTypes", label: "Operation Types" },
      ],
    },
  ],
};
