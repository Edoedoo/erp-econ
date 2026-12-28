import { useEffect, useRef, useState } from "react";

import HeaderSection from "./HeaderSection/HeaderSection";
import NavbarSection from "./NavbarSection/NavbarSection";
import WorkspaceSection from "./WorkspaceSection/WorkspaceSection";

export default function RootLayout({
  // module,
  // headerUi,
  // navbarUi,
  // workspaceUi,
  // headerCore,
  // navbarCore,
  // workspaceCore,
  // vt,
  // vtDefault,
  // actDropdown,
  layout,
  // layoutComponent,
}) {
  const [showSelected, setShowSelected] = useState({ item: [] });
  // const ui = module?.payload?.ui || {};
  // const core = module?.payload?.core || {};
  return (
    <>
      {/* {layout.header && (
        <HeaderSection
        vt={vt}
        vtDefault={vtDefault}
        headerLeft={
          headerUi.left.charAt(1).toUpperCase() + headerUi.left.slice(2)
        }
        headerCenter={headerUi.center}
        headerRight={headerUi.right}
        actDropdown={actDropdown}
        actDropdownOutside={module.actDropdownOutside}
        goPath={ui.header.goPath}
        />
      )} */}
      {layout.navbar && (
        <NavbarSection
        // vt={vt}
        // vtDefault={vtDefault}
        // dataUi={ui.navbar}
        // view={ui.navbar.viewInventory}
        // actDropdown={actDropdown}
        // actDropdownOutside={module.actDropdownOutside}
        // showSelected={showSelected}
        // dataCore={navbarCore}
        />
      )}

      {/* {layout.workspace && (
        <WorkspaceSection
        vt={vt}
        vtDefault={vtDefault}
        dataUi={ui.workspace}
        dataCore={workspaceCore}
        actDropdown={actDropdown}
        selected={ui.navbar === undefined ? "" : ui.navbar.selected}
        actSelected={module.actSelected}
        showSelected={showSelected}
        setShowSelected={setShowSelected}
        />
      )} */}
    </>
  );
}
