export const headerCenterCrm = {
  id: "crm",
  route: "/crm",
  component: [
    {
      key: "overview",
      label: "Overview",
      subMenuItem: [],
    },
    {
      key: "sales",
      label: "Sales",
      subMenuItem: [
        { key: "myPipeline", label: "My Pipeline" },
        { key: "allLeads", label: "All Leads" },
        { key: "myActivities", label: "My Activities" },
      ],
    },
    {
      key: "leads",
      label: "Leads",
      subMenuItem: [
        { key: "leads", label: "Leads" },
        { key: "lostLeads", label: "Lost Leads" },
      ],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [
        { key: "pipelineAnalysis", label: "Pipeline Analysis" },
        { key: "leadAnalysis", label: "Leads Analysis" },
        { key: "activitiesAnalysis", label: "Activities Analysis" },
        { key: "forecast", label: "Forecast" },
      ],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [
        { key: "settings", label: "Settings" },
        { key: "salesTeams", label: "Sales Teams" },
        { key: "salesTags", label: "Sales Tags" },
        { key: "activityTypes", label: "Activity Types" },
        { key: "lostReasons", label: "Lost Reasons" },
        { key: "leadGeneration", label: "Lead Generation" },
      ],
    },
  ],
};
