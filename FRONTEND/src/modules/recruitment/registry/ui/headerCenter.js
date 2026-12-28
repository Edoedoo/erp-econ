export const headerCenterRecruitment = {
  id: "recruitment",
  route: "/recruitment",
  component: [
    {
      key: "overview",
      label: "Overview",
      subMenuItem: [],
    },
    {
      key: "applications",
      label: "Applications",
      subMenuItem: [
        { key: "allApplications", label: "All Applications" },
        { key: "myApplications", label: "My Applications" },
      ],
    },
    {
      key: "recruitment",
      label: "Recruitment",
      subMenuItem: [
        { key: "jobPositions", label: "Job Positions" },
        { key: "applicants", label: "Applicants" },
        { key: "referrals", label: "Referrals" },
      ],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [
        { key: "recruitmentAnalysis", label: "Recruitment Analysis" },
      ],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [
        { key: "settings", label: "Settings" },
        { key: "activityTypes", label: "Activity Types" },
        { key: "recruitmentStages", label: "Stages" },
        { key: "refusalReasons", label: "Refusal Reasons" },
        { key: "sources", label: "Sources" },
      ],
    },
  ],
};
