export const headerCenterEcommerce = {
  id: "ecommerce",
  route: "/ecommerce",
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
        { key: "orders", label: "Orders" },
        { key: "customers", label: "Customers" },
      ],
    },
    {
      key: "products",
      label: "Products",
      subMenuItem: [
        { key: "products", label: "Products" },
        { key: "productVariants", label: "Product Variants" },
        { key: "productCategories", label: "Product Categories" },
        { key: "pricelists", label: "Pricelists" },
        { key: "productTags", label: "Product Tags" },
      ],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [
        { key: "sales", label: "Sales" },
        { key: "products", label: "Products" },
      ],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [
        { key: "settings", label: "Settings" },
        { key: "paymentProviders", label: "Payment Providers" },
        { key: "deliveryMethods", label: "Delivery Methods" },
        { key: "deliveryCarriers", label: "Delivery Carriers" },
        { key: "shippingMethods", label: "Shipping Methods" },
      ],
    },
  ],
};
