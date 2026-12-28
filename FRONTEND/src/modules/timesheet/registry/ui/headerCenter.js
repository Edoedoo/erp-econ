export const headerCenterTimesheets = {
  id: "timesheet",
  route: "/timesheet",
  component: [
    {
      key: "overview",
      label: "Overview",
      subMenuItem: [],
    },
    {
      key: "timesheets",
      label: "Timesheets",
      subMenuItem: [
        { key: "myTimesheets", label: "My Timesheets" },
        { key: "allTimesheets", label: "All Timesheets" },
        { key: "byEmployee", label: "By Employee" },
        { key: "byProject", label: "By Project" },
      ],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [
        { key: "timesheetsAnalysis", label: "Timesheets Analysis" },
        { key: "billableTime", label: "Billable Time" },
        { key: "employeeUtilization", label: "Employee Utilization" },
      ],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [
        { key: "settings", label: "Settings" },
        { key: "billingRates", label: "Billing Rates" },
      ],
    },
  ],
};
