import {
  mergeLayout,
  mergeComponentWorkspace,
  mergeComponentNavbar,
} from "./mergeHarbor";
// import { injector } from "./injector"
import { params } from "../../helper/paramsQuery";
import {
  harborComponentHeaderRegistry,
  harborFieldsFormRegistry,
  harborLayoutFormRegistry,
} from "../registry/ui/harborRegistry";

const isEmptyView = (val) => val === "" || val === null || val === undefined;

export const resolveLayoutHarbor = () => {
  const pathname = window.location.pathname;
  const view = params.view();

  const matched =
    mergeLayout().find(
      (item) =>
        item.route === pathname && !isEmptyView(view) && item.view === view
    ) ??
    mergeLayout().find(
      (item) =>
        item.route === pathname && (isEmptyView(item.view) || isEmptyView(view))
    ) ??
    null;
  return {
    ...matched,
  };
};
export const resolveComponentWorkspaceHarbor = () => {
  const pathname = window.location.pathname;
  const view = params.view();

  const registry = mergeComponentWorkspace();

  const matched =
    registry.find(
      (item) =>
        item.route === pathname && !isEmptyView(view) && item.view === view
    ) ??
    registry.find(
      (item) =>
        item.route === pathname && (isEmptyView(item.view) || isEmptyView(view))
    ) ??
    null;

  return {
    ...matched,
  };
};

export const resolveComponentNavbarHarbor = () => {
  const pathname = window.location.pathname;
  const view = params.view();

  const matched =
    mergeComponentNavbar().find(
      (item) =>
        item.route === pathname && !isEmptyView(view) && item.view === view
    ) ??
    mergeComponentNavbar().find(
      (item) =>
        item.route === pathname && (isEmptyView(item.view) || isEmptyView(view))
    ) ??
    null;
  return {
    ...matched,
  };
};

export const resolveComponentHeaderHarbor = () => {
  const getSegments = (path) => path.replace(/^\/+|\/+$/g, "").split("/");
  const pathname = window.location.pathname;
  const pathSegments = getSegments(pathname);
  const matched =
    harborComponentHeaderRegistry.find((item) => {
      const routeSegments = getSegments(item.route);
      return routeSegments.every((seg, idx) => pathSegments[idx] === seg);
    }) ?? null;
  return {
    ...matched,
  };
};

export const resolveLayoutFormHarbor = () => {
  const pathname = window.location.pathname;
  const vt = params.vt();
  const matched = harborLayoutFormRegistry.find(
    (item) => item.route === pathname && item.vt === vt
  );
  return {
    ...matched,
  };
};

export const resolveFieldsFormHarbor = () => {
  const pathname = window.location.pathname;
  const vt = params.vt();
  const matched = harborFieldsFormRegistry.find(
    (item) => item.route === pathname && item.vt === vt
  );
  return {
    ...matched,
  };
};
