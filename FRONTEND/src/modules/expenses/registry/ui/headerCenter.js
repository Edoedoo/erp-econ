export const headerCenterExpenses = {
  id: "expenses",
  route: "/expenses",
  component: [
    {
      key: "overview",
      label: "Overview",
      subMenuItem: [],
    },
    {
      key: "expenses",
      label: "Expenses",
      subMenuItem: [
        { key: "myExpenses", label: "My Expenses" },
        { key: "allExpenses", label: "All Expenses" },
        { key: "expenseReports", label: "Expense Reports" },
      ],
    },
    {
      key: "reporting",
      label: "Reporting",
      subMenuItem: [{ key: "expensesAnalysis", label: "Expenses Analysis" }],
    },
    {
      key: "configuration",
      label: "Configuration",
      subMenuItem: [
        { key: "settings", label: "Settings" },
        { key: "expenseCategories", label: "Expense Categories" },
        { key: "paymentMethods", label: "Payment Methods" },
      ],
    },
  ],
};
