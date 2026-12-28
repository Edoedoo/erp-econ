export const headerCenterSales = {
  id: "sales",
  route: "/sales",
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
        { key: "quotations", label: "Quotations" },
        { key: "salesOrders", label: "Sales Orders" },
        { key: "customers", label: "Customers" },
      ],
    },
    {
      key: "toInvoice",
      label: "To Invoice",
      subMenuItem: [
        { key: "ordersToInvoice", label: "Orders to Invoice" },
        { key: "salesToInvoice", label: "Sales to Invoice" },
      ],
    },
    {
      key: "products",
      label: "Products",
      subMenuItem: [
        { key: "products", label: "Products" },
        { key: "productVariants", label: "Product Variants" },
        { key: "pricelists", label: "Pricelists" },
      ],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [
        { key: "sales", label: "Sales" },
        { key: "salespersons", label: "Salespersons" },
        { key: "customers", label: "Customers" },
        { key: "products", label: "Products" },
      ],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [
        { key: "settings", label: "Settings" },
        { key: "salesTeams", label: "Sales Teams" },
        { key: "activityTypes", label: "Activity Types" },
        { key: "tags", label: "Tags" },
        { key: "attributes", label: "Attributes" },
        { key: "productCategories", label: "Product Categories" },
      ],
    },
  ],
};
