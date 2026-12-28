export const headerCenterPurchase = {
  id: "purchase",
  route: "/purchase",
  component: [
    {
      key: "overview",
      label: "Overview",
      subMenuItem: [],
    },
    {
      key: "orders",
      label: "Orders",
      subMenuItem: [
        { key: "requestsForQuotation", label: "Requests for Quotation" },
        { key: "purchaseOrders", label: "Purchase Orders" },
        { key: "vendorAgreements", label: "Vendor Agreements" },
      ],
    },
    {
      key: "products",
      label: "Products",
      subMenuItem: [
        { key: "products", label: "Products" },
        { key: "productVariants", label: "Product Variants" },
      ],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [{ key: "purchaseAnalysis", label: "Purchase Analysis" }],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [
        { key: "settings", label: "Settings" },
        { key: "vendorPricelists", label: "Vendor Pricelists" },
        { key: "productCategories", label: "Product Categories" },
        { key: "unitsOfMeasure", label: "Units of Measure" },
        { key: "purchaseAgreementTypes", label: "Purchase Agreement Types" },
      ],
    },
  ],
};
