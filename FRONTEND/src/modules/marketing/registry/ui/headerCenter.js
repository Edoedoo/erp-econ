export const headerCenterMarketing = {
  id: "marketing",
  route: "/marketing",
  component: [
    {
      key: "overview",
      label: "Overview",
      subMenuItem: [],
    },
    {
      key: "campaigns",
      label: "Campaigns",
      subMenuItem: [
        { key: "campaigns", label: "Campaigns" },
        { key: "mailings", label: "Mailings" },
      ],
    },
    {
      key: "emailMarketing",
      label: "Email Marketing",
      subMenuItem: [
        { key: "mailings", label: "Mailings" },
        { key: "mailingLists", label: "Mailing Lists" },
        { key: "mailingContacts", label: "Mailing Contacts" },
        { key: "blacklist", label: "Blacklist" },
      ],
    },
    {
      key: "smsMarketing",
      label: "SMS Marketing",
      subMenuItem: [
        { key: "smsMailings", label: "Mailings" },
        { key: "smsMailingLists", label: "Mailing Lists" },
        { key: "smsBlacklist", label: "Blacklist" },
      ],
    },
    {
      key: "socialMarketing",
      label: "Social Marketing",
      subMenuItem: [
        { key: "socialPosts", label: "Posts" },
        { key: "socialAccounts", label: "Social Accounts" },
        { key: "socialStreams", label: "Social Streams" },
      ],
    },
    {
      key: "marketingAutomation",
      label: "Marketing Automation",
      subMenuItem: [
        { key: "workflows", label: "Workflows" },
        { key: "activities", label: "Activities" },
      ],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [
        { key: "mailingAnalysis", label: "Mailing Analysis" },
        { key: "smsAnalysis", label: "SMS Analysis" },
        { key: "campaignAnalysis", label: "Campaign Analysis" },
      ],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [{ key: "settings", label: "Settings" }],
    },
  ],
};
