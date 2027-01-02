import { useEffect, useState, useRef, useMemo, useCallback, memo } from "react";
import "./List.css";
import { selected } from "../../../helper/selected/selectedEngine";
import { params } from "../../../helper/paramsQuery";

import EmptyState from "../../../component/emptyState/emptyState";

const HeadList = memo(function Headlist({
  thead,
  hasSelection,
  isAllChecked,
  handleSelectAll,
}) {
  return (
    <tr>
      <th className={`checkbox${hasSelection ? "-active" : ""}`}>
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
  );
});

const ListRow = memo(function ListRow({
  row,
  thead,
  isSelected,
  hasSelection,
  onSelect,
  onPointerDown,
  onPointerUpOrLeave,
  onClick,
}) {
  return (
    <>
      <tr
        className={isSelected ? "row-selected" : ""}
        onPointerDown={() => onPointerDown(row)}
        onPointerUp={onPointerUpOrLeave}
        onPointerLeave={onPointerUpOrLeave}
        onContextMenu={(e) => e.preventDefault()}
        onClick={() => onClick(row)}
      >
        <td className={`checkbox${hasSelection ? "-active" : ""}`}>
          <input
            type="checkbox"
            className="checkbox-input"
            checked={isSelected}
            onClick={(e) => e.stopPropagation()}
            onChange={() => onSelect(row)}
          />
        </td>

        {thead?.map((h) => (
          <td key={h.key}>{row[h.key]}</td>
        ))}

        <td className="row-spacer"></td>
      </tr>
    </>
  );
});

function List({ component }) {
  const [selectedData, setSelectedData] = useState(() => selected.get());
  const selectedDataRef = useRef(selectedData);
  const timerRef = useRef(null);
  const longPressRef = useRef(false);
  const thead = component?.thead;
  const data = component?.data;
  const totalCols = (thead?.length ?? 0) + 2;
  useEffect(() => {
    selectedDataRef.current = selectedData;
  }, [selectedData]);

  useEffect(() => {
    const unsubscribe = selected.subscribe(setSelectedData);
    return () => {
      unsubscribe();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const selectedIds = useMemo(
    () => new Set(selectedData.map((item) => item.id)),
    [selectedData]
  );

  const isAllChecked = useMemo(
    () =>
      Array.isArray(data) &&
      data.length > 0 &&
      data.every((row) => selectedIds.has(row.id)),
    [data, selectedIds]
  );

  const clearLongPressTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const handleSelect = useCallback((row) => {
    const exists = selectedDataRef.current.some((item) => item.id === row.id);
    if (exists) {
      selected.remove(row.id);
    } else {
      selected.push(row);
    }
  }, []);

  const handleSelectAll = useCallback(() => {
    if (isAllChecked) {
      selected.clear();
    } else if (Array.isArray(data)) {
      selected.set(data);
    }
  }, [isAllChecked, data]);

  const handlePointerDown = useCallback(
    (row) => {
      longPressRef.current = false;
      clearLongPressTimer();

      if (selectedDataRef.current.length === 0) {
        timerRef.current = setTimeout(() => {
          longPressRef.current = true;
          selected.push(row);
        }, 500);
      }
    },
    [clearLongPressTimer]
  );

  const handlePointerUpOrLeave = useCallback(() => {
    clearLongPressTimer();
  }, [clearLongPressTimer]);

  const handleClick = useCallback(
    (row) => {
      if (longPressRef.current) {
        longPressRef.current = false;
        return;
      }

      if (selectedDataRef.current.length > 0) {
        handleSelect(row);
        return;
      }

      params.vt("form");
      params.mode("edit");
      params.id(row.id);
    },
    [handleSelect]
  );

  const hasSelection = selectedData.length > 0;
  return (
    <div className={`workspace-list ${hasSelection ? "has-selection" : ""}`}>
      <table
        style={{
          "--col-count": thead?.length ?? 0,
        }}
      >
        <thead>
          <HeadList
            thead={thead}
            hasSelection={hasSelection}
            isAllChecked={isAllChecked}
            handleSelectAll={handleSelectAll}
          />
        </thead>
        <tbody>
          {!data?.length ? (
            <tr className="emptyState-row">
              <td colSpan={totalCols} className="emptyState-cell">
                <EmptyState
                  error="200"
                  code="OK"
                  message="data belum ada yang ditambahkan ..."
                  member="akasa"
                />
              </td>
            </tr>
          ) : (
            data.map((b) => (
              <ListRow
                key={b.id}
                row={b}
                thead={thead}
                isSelected={selectedIds.has(b.id)}
                hasSelection={hasSelection}
                onSelect={handleSelect}
                onPointerDown={handlePointerDown}
                onPointerUpOrLeave={handlePointerUpOrLeave}
                onClick={handleClick}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default List;
