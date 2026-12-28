import { useEffect, useState, useRef } from "react";
import "./List.css";
import { selected } from "../../../helper/selected/selectedEngine";
import { params } from "../../../helper/paramsQuery";

function List({ component }) {
  const [selectedData, setSelectedData] = useState(selected.get());
  const timerRef = useRef(null);
  const longPressRef = useRef(false);
  const thead = component.thead;
  const data = component.data;

  useEffect(() => {
    const unsubscribe = selected.subscribe(setSelectedData);
    return () => {
      unsubscribe();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const isChecked = (row) => selectedData.some((item) => item.id === row.id);

  const isAllChecked = data?.length > 0 && data.every((row) => isChecked(row));

  const handleSelect = (row) => {
    if (isChecked(row)) {
      selected.remove(row.id);
    } else {
      selected.push(row);
    }
  };

  const handleSelectAll = () => {
    if (isAllChecked) {
      selected.clear();
    } else {
      selected.set(data);
    }
  };

  const clearLongPressTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const handlePointerDown = (row) => {
    longPressRef.current = false;
    clearLongPressTimer();

    if (selectedData.length === 0) {
      longPressRef.current = false;
      clearLongPressTimer();
      timerRef.current = setTimeout(() => {
        longPressRef.current = true;
        selected.push(row);
      }, 500);
    }
  };

  const handlePointerUpOrLeave = () => {
    clearLongPressTimer();
  };

  const goForm = (row) => {
    params.vt("form");
    params.mode("edit");
    params.id(row.id);
  };

  const handleClick = (row) => {
    if (longPressRef.current) {
      longPressRef.current = false;
      return;
    }

    if (selectedData.length > 0) {
      handleSelect(row);
      return;
    }
    goForm(row);
  };
  const hasSelection = selectedData.length > 0;

  return (
    <div className={`workspace-list ${hasSelection ? "has-selection" : ""}`}>
      <table
        style={{
          "--col-count": thead?.length,
        }}
      >
        <thead>
          <tr>
            <th
              className={`checkbox${selectedData.length > 0 ? "-active" : ""}`}
            >
              <input
                type="checkbox"
                className="checkbox-input"
                checked={isAllChecked}
                onChange={handleSelectAll}
              />
            </th>

            {thead?.map((h) => (
              <th key={h.key}>{h.label}</th>
            ))}

            <th className="row-spacer"></th>
          </tr>
        </thead>
        <tbody>
          {data?.map((b) => (
            <tr
              key={b.id}
              className={isChecked(b) ? "row-selected" : ""}
              onPointerDown={() => handlePointerDown(b)}
              onPointerUp={handlePointerUpOrLeave}
              onPointerLeave={handlePointerUpOrLeave}
              onContextMenu={(e) => e.preventDefault()}
              onClick={() => handleClick(b)}
            >
              <td
                className={`checkbox${
                  selectedData.length > 0 ? "-active" : ""
                }`}
              >
                <input
                  type="checkbox"
                  className="checkbox-input"
                  checked={isChecked(b)}
                  onClick={(e) => e.stopPropagation()}
                  onChange={() => handleSelect(b)}
                />
              </td>

              {thead.map((h) => (
                <td key={h.key}>{b[h.key]}</td>
              ))}

              <td className="row-spacer"></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default List;
