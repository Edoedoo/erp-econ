export const headerCenterEmployees = {
  id: "employees",
  route: "/employees",
  component: [
    {
      key: "overview",
      label: "Overview",
      subMenuItem: [],
    },
    {
      key: "employees",
      label: "Employees",
      subMenuItem: [
        { key: "employees", label: "Employees" },
        { key: "departments", label: "Departments" },
        { key: "teams", label: "Teams" },
        { key: "workLocations", label: "Work Locations" },
      ],
    },
    {
      key: "recruitment",
      label: "Recruitment",
      subMenuItem: [
        { key: "applicants", label: "Applicants" },
        { key: "jobPositions", label: "Job Positions" },
        { key: "recruitmentSources", label: "Recruitment Sources" },
      ],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [
        { key: "employeeAnalysis", label: "Employee Analysis" },
        { key: "recruitmentAnalysis", label: "Recruitment Analysis" },
      ],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [
        { key: "settings", label: "Settings" },
        { key: "employeeTags", label: "Employee Tags" },
        { key: "employmentTypes", label: "Employment Types" },
        { key: "departments", label: "Departments" },
      ],
    },
  ],
};
