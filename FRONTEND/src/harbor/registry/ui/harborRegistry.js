import { headerCenterInventory } from "../../../modules/inventory/registry/ui/headerCenter";
import { headerCenterAccounting } from "../../../modules/accounting/registry/ui/headerCenter";
import {
  initLayoutMenu,
  initComponentMenu,
} from "../../../modules/menu/init/ui/initMenu";
import {
  componentsAccounting,
  layoutsAccounting,
} from "../../../modules/accounting/registry/ui/layout";
import {
  componentPurchase,
  layoutsPurchase,
} from "../../../modules/purchase/registry/ui/layout";
import { headerCenterPurchase } from "../../../modules/purchase/registry/ui/headerCenter";
import {
  componentCrm,
  layoutsCrm,
} from "../../../modules/crm/registry/ui/layout";
import { headerCenterCrm } from "../../../modules/crm/registry/ui/headerCenter";
import {
  componentExpenses,
  layoutsExpenses,
} from "../../../modules/expenses/registry/ui/layout";
import { headerCenterExpenses } from "../../../modules/expenses/registry/ui/headerCenter";
import {
  initComponentSetting,
  initLayoutSetting,
} from "../../../modules/setting/init/ui/initSetting";
import {
  initComponentCalendar,
  initLayoutCalendar,
} from "../../../modules/calendar/init/ui/initCalendar";
import { headerCenterDashboard } from "../../../modules/dashboard/registry/ui/headerCenter";
import {
  componentsDashboard,
  layoutsDashboard,
} from "../../../modules/dashboard/registry/ui/layout";
import {
  initComponentConfiguration,
  initLayoutConfiguration,
} from "../../../modules/configuration/init/ui/initConfiguration";
import { headerCenterEmployees } from "../../../modules/employees/registry/ui/headerCenter";
import {
  componentEmployees,
  layoutsEmployees,
} from "../../../modules/employees/registry/ui/layout";
import { headerCenterSales } from "../../../modules/sales/registry/ui/headerCenter";
import {
  componentSales,
  layoutsSales,
} from "../../../modules/sales/registry/ui/layout";
import { headerCenterManufacturing } from "../../../modules/manufacturing/registry/ui/headerCenter";
import {
  componentManufacturing,
  layoutsManufacturing,
} from "../../../modules/manufacturing/registry/ui/layout";
import {
  componentProjects,
  layoutsProjects,
} from "../../../modules/project/registry/ui/layout";
import { headerCenterProjects } from "../../../modules/project/registry/ui/headerCenter";
import { headerCenterTimesheets } from "../../../modules/timesheet/registry/ui/headerCenter";
import {
  componentTimesheet,
  layoutsTimesheet,
} from "../../../modules/timesheet/registry/ui/layout";
import { headerCenterMarketing } from "../../../modules/marketing/registry/ui/headerCenter";
import {
  componentMarketing,
  layoutsMarketing,
} from "../../../modules/marketing/registry/ui/layout";
import { headerCenterWebsite } from "../../../modules/website/registry/ui/headerCenter";
import {
  componentWebsite,
  layoutsWebsite,
} from "../../../modules/website/registry/ui/layout";
import { headerCenterEcommerce } from "../../../modules/ecommerce/registry/ui/headerCenter";
import {
  componenEcommerce,
  layoutsEcommerce,
} from "../../../modules/ecommerce/registry/ui/layout";
import { headerCenterQuality } from "../../../modules/quality/registry/ui/headerCernter";
import {
  componentQuality,
  layoutsQuality,
} from "../../../modules/quality/registry/ui/layout";
import { headerCenterFleet } from "../../../modules/fleet/registry/ui/headerCenter";
import {
  componentFleet,
  layoutsFleet,
} from "../../../modules/fleet/registry/ui/layout";
import { headerCenterRecruitment } from "../../../modules/recruitment/registry/ui/headerCenter";
import {
  componentRecruitment,
  layoutsRecruitment,
} from "../../../modules/recruitment/registry/ui/layout";
import { headerCenterDocuments } from "../../../modules/documents/registry/ui/headerCenter";
import {
  componentDocument,
  layoutsDocument,
} from "../../../modules/documents/registry/ui/layout";
import {
  initFieldsFormInventory,
  initLayoutFormInventory,
  initlayoutInventory,
  intComponentNavbarInventory,
} from "../../../modules/inventory/init/ui/initInventory";
import { initComponentWorkspaceInventory } from "../../../modules/inventory/init/core/initCoreInventory";

export const harborLayoutRegistry = [
  initLayoutMenu,
  ...layoutsAccounting,
  ...initlayoutInventory,
  ...layoutsPurchase,
  ...layoutsCrm,
  ...layoutsExpenses,
  initLayoutSetting,
  initLayoutCalendar,
  ...layoutsDashboard,
  initLayoutConfiguration,
  ...layoutsEmployees,
  ...layoutsSales,
  ...layoutsManufacturing,
  ...layoutsProjects,
  ...layoutsTimesheet,
  ...layoutsMarketing,
  ...layoutsWebsite,
  ...layoutsEcommerce,
  ...layoutsQuality,
  ...layoutsFleet,
  ...layoutsRecruitment,
  ...layoutsDocument,
];

export const harborComponentWorkspaceRegistry = [
  initComponentMenu,
  ...componentsAccounting,
  ...initComponentWorkspaceInventory,
  ...componentPurchase,
  ...componentCrm,
  ...componentExpenses,
  initComponentSetting,
  initComponentCalendar,
  ...componentsDashboard,
  initComponentConfiguration,
  ...componentEmployees,
  ...componentSales,
  ...componentManufacturing,
  ...componentProjects,
  ...componentTimesheet,
  ...componentMarketing,
  ...componentWebsite,
  ...componenEcommerce,
  ...componentQuality,
  ...componentFleet,
  ...componentRecruitment,
  ...componentDocument,
];
export const harborComponentHeaderRegistry = [
  headerCenterAccounting,
  headerCenterInventory,
  headerCenterPurchase,
  headerCenterCrm,
  headerCenterExpenses,
  headerCenterDashboard,
  headerCenterEmployees,
  headerCenterSales,
  headerCenterManufacturing,
  headerCenterProjects,
  headerCenterTimesheets,
  headerCenterMarketing,
  headerCenterWebsite,
  headerCenterEcommerce,
  headerCenterQuality,
  headerCenterFleet,
  headerCenterRecruitment,
  headerCenterDocuments,
];

export const harborComponentNavbarRegistry = [...intComponentNavbarInventory];

export const harborLayoutFormRegistry = [...initLayoutFormInventory];
export const harborFieldsFormRegistry = [...initFieldsFormInventory];
