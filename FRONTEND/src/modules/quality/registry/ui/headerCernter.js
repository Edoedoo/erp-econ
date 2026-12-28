export const headerCenterQuality = {
  id: "quality",
  route: "/quality",
  component: [
    {
      key: "overview",
      label: "Overview",
      subMenuItem: [],
    },
    {
      key: "qualityControl",
      label: "Quality Control",
      subMenuItem: [
        { key: "qualityChecks", label: "Quality Checks" },
        { key: "qualityAlerts", label: "Quality Alerts" },
      ],
    },
    {
      key: "control",
      label: "Control",
      subMenuItem: [
        { key: "controlPoints", label: "Control Points" },
        { key: "qualityTeams", label: "Quality Teams" },
      ],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [
        { key: "qualityChecks", label: "Quality Checks" },
        { key: "qualityAlerts", label: "Quality Alerts" },
      ],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [
        { key: "settings", label: "Settings" },
        { key: "qualityTeams", label: "Quality Teams" },
        { key: "qualityTags", label: "Quality Tags" },
        { key: "qualityReasons", label: "Quality Reasons" },
      ],
    },
  ],
};
