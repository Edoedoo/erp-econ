import { useEffect, useState } from "react";
import NotFound from "./ErrorSystem/404page.jsx/404page";

import { engineLayoutHarbor, engineGoPath } from "../harbor/engine";
import HeaderSection from "./RootLayout/HeaderSection/HeaderSection";
import NavbarSection from "./RootLayout/NavbarSection/NavbarSection";
import WorkspaceSection from "./RootLayout/WorkspaceSection/WorkspaceSection";

import { params } from "../helper/paramsQuery";

function App() {
  const [, setRender] = useState(0);
  useEffect(() => {
    const unsubscribeLayout = engineLayoutHarbor().subscribe(() => {
      setRender((prev) => prev + 1);
    });
    const unsubscribePath = engineGoPath().subscribe(() => {
      setRender((prev) => prev + 1);
    });

    return () => {
      unsubscribeLayout();
      unsubscribePath();
    };
  }, []);

  const layout = engineLayoutHarbor()?.getState();
  const goPath = engineGoPath()?.getState();
  const viewType = params.vt() === null ? layout.vtDefault : params.vt();

  if (layout.layout === null) {
    console.warn("layout no registry");
    return (
      <NotFound
        error="404"
        code="Not Found"
        message="maaf, layout tidak ada"
        member="bayu"
      />
    );
  }
  if (!layout) {
    console.warn("layout no registry");
    return (
      <NotFound
        error="404"
        code="Not Found"
        message="maaf, layout tidak ada"
        member="bayu"
      />
    );
  }
  if (Object.keys(layout).length === 0) {
    console.warn("module no registry");
    return (
      <NotFound
        error="404"
        code="Not Found"
        message="Maaf, halaman yang Anda cari mungkin sudah dihapus, diubah namanya, atau tidak tersedia untuk sementara"
        member="laras"
      />
    );
  }
  return (
    <>
      {layout.layout.header && (
        <HeaderSection
          layout={layout.layout}
          goPath={goPath}
          module={layout.module}
        />
      )}
      {layout.layout.navbar && (
        <NavbarSection
          goPath={goPath}
          title={layout.title}
          layout={layout.layout}
          vt={viewType}
        />
      )}
      {layout.layout.workspace && (
        <WorkspaceSection
          vt={params.vt()}
          vtDefault={layout.vtDefault}
          goPath={goPath}
        />
      )}
    </>
  );
}

export default App;
