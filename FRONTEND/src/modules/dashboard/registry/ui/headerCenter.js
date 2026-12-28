export const headerCenterDashboard = {
  id: "dashboard",
  route: "/dashboard",
  component: [
    {
      key: "overview",
      label: "Overview",
      subMenuItem: [],
    },
    {
      key: "boards",
      label: "Boards",
      subMenuItem: [
        { key: "myDashboard", label: "My Dashboard" },
        { key: "sharedDashboards", label: "Shared Dashboards" },
      ],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [
        { key: "sales", label: "Sales" },
        { key: "purchases", label: "Purchases" },
        { key: "invoicing", label: "Invoicing" },
        { key: "inventory", label: "Inventory" },
        { key: "accounting", label: "Accounting" },
      ],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [{ key: "settings", label: "Settings" }],
    },
  ],
};
