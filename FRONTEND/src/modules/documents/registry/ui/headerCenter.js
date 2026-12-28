export const headerCenterDocuments = {
  id: "documents",
  route: "/document",
  component: [
    {
      key: "overview",
      label: "Overview",
      subMenuItem: [],
    },
    {
      key: "documents",
      label: "Documents",
      subMenuItem: [
        { key: "allDocuments", label: "All Documents" },
        { key: "myDocuments", label: "My Documents" },
        { key: "sharedDocuments", label: "Shared with Me" },
        { key: "recentDocuments", label: "Recent" },
        { key: "starredDocuments", label: "Starred" },
      ],
    },
    {
      key: "workspaces",
      label: "Workspaces",
      subMenuItem: [{ key: "workspaces", label: "Workspaces" }],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [{ key: "documentsAnalysis", label: "Documents Analysis" }],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [
        { key: "settings", label: "Settings" },
        { key: "tags", label: "Tags" },
        { key: "workspaces", label: "Workspaces" },
        { key: "shareRules", label: "Share Rules" },
      ],
    },
  ],
};
