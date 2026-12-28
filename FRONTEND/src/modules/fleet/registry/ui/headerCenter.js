export const headerCenterFleet = {
  id: "fleet",
  route: "/fleet",
  component: [
    {
      key: "overview",
      label: "Overview",
      subMenuItem: [],
    },
    {
      key: "vehicles",
      label: "Vehicles",
      subMenuItem: [
        { key: "vehicles", label: "Vehicles" },
        { key: "vehicleContracts", label: "Contracts" },
        { key: "vehicleServices", label: "Services" },
        { key: "vehicleOdometers", label: "Odometers" },
      ],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [{ key: "vehicleAnalysis", label: "Vehicles Analysis" }],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [
        { key: "settings", label: "Settings" },
        { key: "vehicleModels", label: "Vehicle Models" },
        { key: "vehicleBrands", label: "Vehicle Brands" },
        { key: "vehicleTags", label: "Vehicle Tags" },
        { key: "vehicleTypes", label: "Vehicle Types" },
        { key: "contractTypes", label: "Contract Types" },
        { key: "serviceTypes", label: "Service Types" },
      ],
    },
  ],
};
