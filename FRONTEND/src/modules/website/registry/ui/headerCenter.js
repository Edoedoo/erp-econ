export const headerCenterWebsite = {
  id: "website",
  route: "/website",
  component: [
    {
      key: "overview",
      label: "Overview",
      subMenuItem: [],
    },
    {
      key: "site",
      label: "Site",
      subMenuItem: [
        { key: "pages", label: "Pages" },
        { key: "menus", label: "Menus" },
        { key: "buildingBlocks", label: "Building Blocks" },
      ],
    },
    {
      key: "content",
      label: "Content",
      subMenuItem: [
        { key: "blogPosts", label: "Blog Posts" },
        { key: "blogs", label: "Blogs" },
        { key: "forums", label: "Forums" },
      ],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [{ key: "analytics", label: "Analytics" }],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [
        { key: "settings", label: "Settings" },
        { key: "domains", label: "Domains" },
        { key: "redirects", label: "Redirects" },
      ],
    },
  ],
};
