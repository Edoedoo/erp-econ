import AppGrid from "../../ViewType/AppGrid/AppGrid";
import Kanban from "../../ViewType/Kanban/kanban";
import List from "../../ViewType/List/List";
import Form from "../../ViewType/Form/Form";
import NotFound from "../../ErrorSystem/404page.jsx/404page";

import { params } from "../../../helper/paramsQuery";

import "./WorkspaceSection.css";

import { engineComponentWorkspaceHarbor } from "../../../harbor/engine";
import { useEffect, useState } from "react";

function WorkspaceSection({ vt, vtDefault, goPath }) {
  const [, setRender] = useState(0);
  useEffect(() => {
    const unsubscribeComponent = engineComponentWorkspaceHarbor().subscribe(
      () => {
        setRender((prev) => prev + 1);
      }
    );

    return () => {
      unsubscribeComponent();
    };
  }, []);

  const component = engineComponentWorkspaceHarbor?.()?.getState?.()?.component;
  const registry = {
    appgrid: AppGrid,
    kanban: Kanban,
    list: List,
    form: Form,
  };

  const ViewType = registry[vt || vtDefault];
  if (!component) {
    console.warn("component undefined");
    return (
      <NotFound
        error="500"
        code="Internal Server Error"
        message="component hilang atau tidak terbaca"
        member="rudra"
      />
    );
  }
  return (
    <div className="workspace-section">
      {ViewType ? (
        <ViewType
          component={component}
          goPath={goPath}
          vt={vt}
          action={[]}
          dropdown={[]}
          content={[]}
          realtime={[]}
          dataCore={{}}
          showDropdown={{}}
          setShowDropdown={{}}
          wrapperRef={{}}
          actDropdown={{}}
          selected={{}}
          actSelected={{}}
          showSelected={{}}
          setShowSelected={{}}
        />
      ) : (
        <NotFound member="rudra" message={`view type "${vt}" tidak ada`} />
      )}
    </div>
  );
}

export default WorkspaceSection;
