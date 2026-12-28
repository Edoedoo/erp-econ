import "./NavbarSection.css";
import btnGear from "../../../Assets/SVG/settingAction.svg";
import Search from "../../../component/search/search";
import exportt from "../../../Assets/SVG/export.svg";
import { useState, useEffect } from "react";
import { selected } from "../../../helper/selected/selectedEngine";
import { engineComponentNavbarHarbor } from "../../../harbor/engine";

import nextPage from "../../../Assets/SVG/nextPage.svg";
import prevPage from "../../../Assets/SVG/prevPage.svg";
import kanban from "../../../Assets/SVG/kanban.svg";
import list from "../../../Assets/SVG/list.svg";
import { params } from "../../../helper/paramsQuery";

function NavbarSection({ title = "", layout = {}, goPath, vt }) {
  const [dataSelected, setDataSelected] = useState(selected.get());
  const [pagination, setPagination] = useState(0);
  const [, setRender] = useState(0);
  useEffect(() => {
    return selected.subscribe(setDataSelected);
  }, []);
  useEffect(() => {
    const unsubscribeComponent = engineComponentNavbarHarbor().subscribe(() => {
      setRender((prev) => prev + 1);
    });

    return () => {
      unsubscribeComponent();
    };
  }, []);
  const component = engineComponentNavbarHarbor?.()?.getState?.()?.component;
  const viewType = params.vt();
  const [gear, setGear] = useState(false);

  const limit = vt === "list" ? 80 : 40;
  return (
    <div className="navbar-section">
      <div className="top-navbar">
        {layout.navbarTitle && (
          <div className="top-navbar-title">
            <div>
              <h4>{component.navbarTitle}</h4>
            </div>
          </div>
        )}

        {layout.navbarSearch && (
          <div className="top-navbar-search">
            <Search />
          </div>
        )}
      </div>

      <div className="midle-navbar">
        {layout.navbarBtnCrud && (
          <div className="midle-navbar-btn-crud">
            {component.navbarBtnCrud
              .filter((f) => f.vt.includes(viewType))
              .map((i) => (
                <div
                  className="btnCrud"
                  key={i.key}
                  onClick={() => i?.action()}
                >
                  {i.label}
                </div>
              ))}
          </div>
        )}
        {vt === "form" ? (
          false
        ) : (
          <>
            {layout.navbarExport && (
              <div className="midle-navbar-btn-crud-other">
                <img className="btnExport" src={exportt} alt="" />
              </div>
            )}
          </>
        )}
      </div>

      <div className="bottom-navbar">
        {layout.navbarBtnAction && (
          <>
            {dataSelected.length > 0 && (
              <div className="bottom-navbar-action">
                <div className="btnAction"></div>
              </div>
            )}
          </>
        )}
        {layout.navbarSelected && (
          <>
            {dataSelected.length > 0 && (
              <div className="bottom-navbar-gear">
                <div className="bottom-navbar-selected">
                  <span>{dataSelected.length} selected</span>
                  <div
                    className="clear-selected"
                    onMouseDown={() => selected.clear()}
                  >
                    X
                  </div>
                </div>

                <img
                  src={btnGear}
                  className={`bottom-navbar-btn-gear`}
                  onMouseDown={() => setGear(gear === false ? true : false)}
                />
                {gear && (
                  <div className="dropdown-gear">
                    <div>
                      <span>delete</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}
        {vt === "form" ? (
          false
        ) : (
          <>
            {layout.navbarBtnVt && (
              <div className="bottom-navbar-vt">
                <div className="pagination">
                  <span>1-{limit} / 26 </span>
                  <img src={prevPage} alt="" />
                  <img src={nextPage} alt="" />
                </div>
                <div className="vt">
                  <img
                    src={kanban}
                    alt=""
                    className="kanban"
                    onClick={() => params.vt("kanban")}
                  />
                  <div className="tooltip-kanban">kanban</div>
                  <img
                    src={list}
                    alt=""
                    className="list"
                    onClick={() => params.vt("list")}
                  />
                  <div className="tooltip-list">list</div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default NavbarSection;
