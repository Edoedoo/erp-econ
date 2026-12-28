import profile from "../../../Assets/SVG/profile.svg";
import chat from "../../../Assets/SVG/notificationChat.svg";
import btnMenu from "../../../Assets/SVG/btnMenu.svg";
import "./HeaderSection.css";
import { useState, useEffect, useRef } from "react";
import { headerRight } from "../../../content/contentHeader";
import { engineComponentHeaderHarbor } from "../../../harbor/engine";

function HeaderSection({ layout, goPath, module }) {
  const [showDropdownHeaderCenter, setDropdown] = useState(null);
  const [, setRender] = useState(0);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const unsubscribeComponentHeader = engineComponentHeaderHarbor().subscribe(
      () => {
        setRender((prev) => prev + 1);
      }
    );
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      unsubscribeComponentHeader();
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const component = engineComponentHeaderHarbor().getState().component;

  return (
    <div className="header-section">
      <div className="header-left">
        {layout.headerLeft && (
          <>
            <img
              src={btnMenu}
              onClick={(e) => {
                e.stopPropagation(), goPath("/"), setDropdown(false);
              }}
            />
            <h3>{module}</h3>
          </>
        )}
      </div>
      {layout.headerCenter && (
        <div className="header-center">
          {component.map((a) => {
            return (
              <div
                key={a.key}
                className={`menuItem ${
                  showDropdownHeaderCenter === a.key && a.subMenuItem.length > 0
                    ? "menuItemActive"
                    : ""
                }`}
                // ref={dropdownRef}
                onMouseDown={(e) => {
                  a.subMenuItem.length > 0
                    ? (e.stopPropagation(),
                      setDropdown(
                        showDropdownHeaderCenter === a.key ? false : a.key
                      ))
                    : goPath("dashboard");
                }}
              >
                <h4>{a.label}</h4>
                {showDropdownHeaderCenter === a.key &&
                  a.subMenuItem.length > 0 && (
                    <div
                      className="subMenu"
                      onMouseDown={(e) => e.stopPropagation()}
                    >
                      {a.subMenuItem.map((s) => {
                        return (
                          <h4
                            key={s.key}
                            className="subMenuItem"
                            ref={dropdownRef}
                            onClick={() => (setDropdown(false), goPath(s.key))}
                          >
                            {s.label}
                          </h4>
                        );
                      })}
                    </div>
                  )}
              </div>
            );
          })}
        </div>
      )}

      <div className="header-right">
        <span className="message-header">
          <img src={chat} />
          <span className="badge-message-header">
            {headerRight.badgeMessage}
          </span>
        </span>
        <span className="profile-header">
          <img
            src={headerRight.image === undefined ? profile : headerRight.image}
          />
          <span>{headerRight.username}</span>
        </span>
      </div>
    </div>
  );
}

export default HeaderSection;
