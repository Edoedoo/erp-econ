export const headerCenterProjects = {
  id: "projects",
  route: "/project",
  component: [
    {
      key: "overview",
      label: "Overview",
      subMenuItem: [],
    },
    {
      key: "projects",
      label: "Projects",
      subMenuItem: [
        { key: "myProjects", label: "My Projects" },
        { key: "allProjects", label: "All Projects" },
        { key: "tasks", label: "Tasks" },
        { key: "myTasks", label: "My Tasks" },
        { key: "allTasks", label: "All Tasks" },
      ],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [
        { key: "tasksAnalysis", label: "Tasks Analysis" },
        { key: "burndownChart", label: "Burndown Chart" },
        { key: "customerRatings", label: "Customer Ratings" },
      ],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [
        { key: "settings", label: "Settings" },
        { key: "taskStages", label: "Task Stages" },
        { key: "activityTypes", label: "Activity Types" },
        { key: "tags", label: "Tags" },
      ],
    },
  ],
};
