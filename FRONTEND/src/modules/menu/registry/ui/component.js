import btnInventory from "../../../../Assets/SVG/menuGrid/btnInventory.svg";
import btnAccounting from "../../../../Assets/SVG/menuGrid/btnAccounting.svg";
import btnPurchase from "../../../../Assets/SVG/menuGrid/btnPurchase.svg";
import btnSetting from "../../../../Assets/SVG/menuGrid/btnSetting.svg";
import btnPos from "../../../../Assets/SVG/menuGrid/btnPos.svg";
import btnCrm from "../../../../Assets/SVG/menuGrid/btnCrm.svg";
import btnConfiguration from "../../../../Assets/SVG/menuGrid/btnConfiguration.svg";
import btnExpenses from "../../../../Assets/SVG/menuGrid/btnExpenses.svg";
import btnEmployees from "../../../../Assets/SVG/menuGrid/btnEmployees.svg";
import btnMembers from "../../../../Assets/SVG/menuGrid/btnMembers.svg";
import btnSales from "../../../../Assets/SVG/menuGrid/btnSales.svg";
import btnDashboard from "../../../../Assets/SVG/menuGrid/btnDashboard.svg";
import btnManufacturing from "../../../../Assets/SVG/menuGrid/btnManufacturing.svg";
import btnProject from "../../../../Assets/SVG/menuGrid/btnProject.svg";
import btnTimesheet from "../../../../Assets/SVG/menuGrid/btnTimesheet.svg";
import btnHelpdesk from "../../../../Assets/SVG/menuGrid/btnHelpdesk.svg";
import btnMarketing from "../../../../Assets/SVG/menuGrid/btnMarketing.svg";
import btnWebsite from "../../../../Assets/SVG/menuGrid/btnWebsite.svg";
import btnEcommerce from "../../../../Assets/SVG/menuGrid/btnEcommerce.svg";
import btnQuality from "../../../../Assets/SVG/menuGrid/btnQuality.svg";
import btnMaintenance from "../../../../Assets/SVG/menuGrid/btnMaintenance.svg";
import btnFleet from "../../../../Assets/SVG/menuGrid/btnFleet.svg";
import btnRecruitment from "../../../../Assets/SVG/menuGrid/btnRecruitment.svg";
import btnDocument from "../../../../Assets/SVG/menuGrid/btnDocument.svg";
import btnCalendar from "../../../../Assets/SVG/menuGrid/btnCalendar.svg";

import { params } from "../../../../helper/paramsQuery";

export const componentAppgrid = {
  id: "menu",
  route: "/",
  vt: params.vt,
  vtDefault: "appgrid",
  view: "",
  component: [
    {
      key: "inventory",
      label: "Inventory",
      active: true,
      path: "/inventory/dashboard",
      description: "Manage products, stock, and warehouse operations",
      icon: btnInventory,
      badge: 6,
    },
    {
      key: "accounting",
      label: "Accounting",
      active: true,
      path: "/accounting/dashboard",
      description: "Manage invoices, journals, and financial reports",
      icon: btnAccounting,
      badge: 6,
    },
    {
      key: "purchase",
      label: "Purchase",
      active: true,
      path: "/purchase/dashboard",
      description: "Handle procurement, vendors, and purchase orders",
      icon: btnPurchase,
      badge: 6,
    },
    {
      key: "setting",
      label: "Setting",
      active: true,
      path: "/setting",
      description: "Manage application preferences and personalization",
      icon: btnSetting,
      badge: 6,
    },
    {
      key: "pointOfSale",
      label: "Point Of Sale",
      active: true,
      path: "/pointOfSale",
      description: "Handle cashier operations and retail transactions",
      icon: btnPos,
      badge: 6,
    },
    {
      key: "dashboard",
      active: true,
      path: "/dashboard/dashboard",
      icon: btnDashboard,
      label: "Dashboard",
      description: "Overview analytics, activity, and business performance",
      badge: 20,
    },

    {
      key: "crm",
      path: "/crm/dashboard",
      icon: btnCrm,
      active: true,
      badge: 0,
      label: "CRM",
      description: "Track leads, customers, and sales pipelines",
    },

    {
      key: "configuration",
      path: "/configuration",
      icon: btnConfiguration,
      active: true,
      key: "configuration",
      badge: 2,
      key: "configuration",
      label: "Configuration",
      description: "Configure modules, permissions, and system settings",
    },

    {
      key: "expenses",
      active: true,
      path: "/expenses/dashboard",
      icon: btnExpenses,
      label: "Expenses",
      description: "Track operational expenses and reimbursement requests",
      badge: 0,
    },

    {
      key: "employees",
      active: true,
      path: "/employees/dashboard",
      icon: btnEmployees,
      label: "Employees",
      description: "Manage employee profiles, attendance, and contracts",
      badge: 11,
    },

    {
      key: "members",
      active: true,
      path: "/members",
      icon: btnMembers,
      label: "Members",
      description: "Manage member accounts, subscriptions, and activities",
      badge: 0,
    },

    {
      key: "sales",
      active: true,
      path: "/sales/dashboard",
      icon: btnSales,
      label: "Sales",
      description: "Manage quotations, orders, and customer sales",
      badge: 14,
    },

    {
      key: "manufacturing",
      active: true,
      path: "/manufacturing/dashboard",
      icon: btnManufacturing,
      label: "Manufacturing",
      description: "Control production orders and manufacturing workflows",
      badge: 0,
    },

    {
      key: "project",
      active: true,
      path: "/project/dashboard",
      icon: btnProject,
      label: "Project",
      description: "Organize projects, tasks, and collaboration workflows",
      badge: 5,
    },

    {
      key: "timesheet",
      active: true,
      path: "/timesheet/dashboard",
      icon: btnTimesheet,
      label: "Timesheet",
      description: "Track working hours, attendance, and time reports",
      key: "timesheet",
      badge: 0,
    },

    {
      key: "helpdesk",
      active: true,
      path: "/helpdesk",
      icon: btnHelpdesk,
      label: "Helpdesk",
      description: "Manage support tickets, customer issues, and resolutions",
      badge: 17,
    },

    {
      key: "marketing",
      active: true,
      path: "/marketing/dashboard",
      icon: btnMarketing,
      label: "Marketing",
      description: "Manage campaigns, promotions, and audience engagement",
      badge: 4,
    },

    {
      key: "website",
      active: true,
      path: "/website/dashboard",
      icon: btnWebsite,
      label: "Website",
      description: "Build and manage website pages and content",
      badge: 0,
    },

    {
      key: "ecommerce",
      active: true,
      path: "/ecommerce/dashboard",
      icon: btnEcommerce,
      label: "E-Commerce",
      description: "Manage online store products, orders, and payments",
      badge: 13,
    },

    {
      key: "quality",
      active: true,
      path: "/quality/dashboard",
      icon: btnQuality,
      label: "Quality",
      description: "Monitor inspections, quality checks, and compliance",
      badge: 0,
    },

    {
      key: "maintenance",
      active: true,
      path: "/maintenance",
      icon: btnMaintenance,
      label: "Maintenance",
      description: "Schedule equipment maintenance and service operations",
      badge: 1,
    },

    {
      key: "fleet",
      active: true,
      path: "/fleet/dashboard",
      icon: btnFleet,
      label: "Fleet",
      description: "Manage vehicles, drivers, and transportation operations",
      badge: 0,
    },

    {
      key: "recruitment",
      active: true,
      path: "/recruitment/dashboard",
      icon: btnRecruitment,
      label: "Recruitment",
      description: "Manage job vacancies, candidates, and hiring processes",
      badge: 7,
    },

    {
      key: "documents",
      active: true,
      path: "/document/dashboard",
      icon: btnDocument,
      label: "Documents",
      description: "Store, organize, and manage digital documents",
      badge: 0,
    },

    {
      key: "calendar",
      active: true,
      path: "/calendar",
      icon: btnCalendar,
      label: "Calendar",
      description: "Manage schedules, meetings, and event planning",
      badge: 12,
    },
  ],
};
