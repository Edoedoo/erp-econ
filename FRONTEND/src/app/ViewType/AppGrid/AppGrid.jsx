import optionSetting from "../../../Assets/SVG/optionSetting.svg";
import openLink from "../../../Assets/SVG/openLink.svg";
import "./AppGrid.css";
import { useEffect, useRef, useState } from "react";
function AppGrid({
  component,
  action,
  content,
  realtime,
  showDropdown,
  setShowDropdown,
  wrapperRef,
  actDropdown,

  goPath,
}) {
  const [dropdown, setDropdown] = useState(false);
  const refAppgrid = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (refAppgrid.current && !refAppgrid.current.contains(event.target)) {
        setDropdown(false);
      }
    };
    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);
  return (
    <div className="app-grid">
      {component
        .filter((i) => i.active)
        .map((item) => {
          return (
            <div
              key={item.key}
              className="card-app"
              onClick={(e) => {
                e.stopPropagation(), goPath(item.path);
              }}
            >
              <img
                src={optionSetting}
                className="option"
                onClick={(e) => {
                  e.stopPropagation(),
                    setDropdown(dropdown === false ? item.key : false);
                }}
              />
              {!dropdown && <span className="option-card">option</span>}

              {dropdown === item.key && (
                <div>
                  <span
                    className="option-dropdown"
                    ref={refAppgrid}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="option-dropdown-shortcut">
                      <div
                        className="option-dropdown-row"
                        // onClick={(e) => (
                        //   e.stopPropagation(), console.log("tes")
                        // )}
                      >
                        <span></span>
                        <span>row</span>
                        <span className="last-dropdown-row">row</span>
                      </div>
                    </div>
                    <div className="option-dropdown-apperance">
                      <div className="option-dropdown-row">
                        <span>apperance</span>
                        <span className="last-dropdown-row"></span>
                      </div>
                    </div>
                    <div className="documentationLink">
                      <div
                        className="documentation-dropdown-row"
                        // onClick={(e) => (
                        //   e.stopPropagation(), console.log("tes")
                        // )}
                      >
                        <span></span>
                        <span>
                          <img alt="" />
                        </span>
                      </div>
                    </div>
                  </span>
                </div>
              )}

              <span className="card-identity">
                <img src={item.icon} alt="" />

                <div>
                  <span>{item.badge}</span>
                </div>
                <h4>{item.label}</h4>
              </span>
              <span className="description-card">{item.description}</span>
            </div>
          );
        })}
    </div>
  );
}

export default AppGrid;
