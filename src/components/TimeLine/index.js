import React, { useState } from "react";
import assignLanes from "../../utils/assignLanes";
import timelineItems from "../../timelineItems";
import "./styles.css";

function Timeline() {
  const [lanes, setLanes] = useState(assignLanes(timelineItems));
  const [zoom, setZoom] = useState(20);
  const [dragging, setDragging] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const allItems = lanes.flat();

  // minimum and maximum data with 7 days slack
  const rawMin = new Date(Math.min(...allItems.map(i => new Date(i.start))));
  const rawMax = new Date(Math.max(...allItems.map(i => new Date(i.end))));

  const minDate = new Date(rawMin);
  minDate.setDate(minDate.getDate() - 7);

  const maxDate = new Date(rawMax);
  maxDate.setDate(maxDate.getDate() + 7);

  const days = Math.floor((maxDate - minDate) / (1000 * 60 * 60 * 24));

  const dates = Array.from({ length: days + 1 }, (_, i) => {
    const d = new Date(minDate);
    d.setDate(minDate.getDate() + i);
    return d;
  });

  function dateToX(date) {
    return ((new Date(date) - minDate) / (1000 * 60 * 60 * 24)) * zoom;
  }

  function xToDate(x) {
    const d = new Date(minDate);
    d.setDate(d.getDate() + Math.round(x / zoom));
    return d;
  }

  // Drag & Drop
  function onDragStart(e, item) {
    if (editingId === item.id) return;
    setDragging({
      id: item.id,
      offsetX: e.clientX - dateToX(item.start),
      width: dateToX(item.end) - dateToX(item.start),
    });
  }

  function onDrag(e) {
    if (!dragging) return;
    const newStart = xToDate(e.clientX - dragging.offsetX);
    const newEnd = new Date(newStart);
    newEnd.setDate(newEnd.getDate() + dragging.width / zoom);

    const newLanes = lanes.map(lane =>
      lane.map(item =>
        item.id === dragging.id
          ? {
              ...item,
              start: newStart.toISOString().slice(0, 10),
              end: newEnd.toISOString().slice(0, 10),
            }
          : item
      )
    );
    setLanes(newLanes);
  }

  function onDragEnd() {
    setDragging(null);
  }

  // Edit name
  function handleDoubleClick(item) {
    setEditingId(item.id);
    setEditValue(item.name);
  }

  function handleEditChange(e) {
    setEditValue(e.target.value);
  }

  function handleEditSave() {
    const newLanes = lanes.map(lane =>
      lane.map(item =>
        item.id === editingId ? { ...item, name: editValue } : item
      )
    );
    setLanes(newLanes);
    setEditingId(null);
    setEditValue("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleEditSave();
    else if (e.key === "Escape") {
      setEditingId(null);
      setEditValue("");
    }
  }

  return (
    <div>
      {/* Zoom */}
      <div className="zoom-controls">
        <button onClick={() => setZoom(z => Math.max(5, z - 5))}>-</button>
        <button onClick={() => setZoom(z => z + 5)}>+</button>
      </div>

      <div
        className="timeline"
        onMouseMove={onDrag}
        onMouseUp={onDragEnd}
      >
        {/* Today Line*/}
        <div
          className="today-line"
          style={{ left: dateToX(new Date()) }}
        ></div>

        {/* Dates scale */}
        <div className="scale" style={{ position: "relative", height: "30px" }}>
          {dates.map((d, i) => {
            if (zoom < 15 && i % 2 !== 0) return null;
            if (zoom < 10 && i % 3 !== 0) return null;
            return (
              <div
                key={i}
                className="day-cell"
                style={{
                  position: "absolute",
                  left: i * zoom,
                  width: zoom,
                  textAlign: "center",
                  fontSize: "10px",
                }}
              >
                {d.getDate()}/{d.getMonth() + 1}
              </div>
            );
          })}
        </div>

        {/* Lanes */}
        {lanes.map((lane, i) => (
          <div
            key={i}
            className="lane"
            style={{
              position: "relative",
              height: "50px",
              borderBottom: "1px solid #eee",
            }}
          >
            {lane.map(item => (
              <div
                key={item.id}
                className="item"
                style={{
                  position: "absolute",
                  left: dateToX(item.start),
                  width: dateToX(item.end) - dateToX(item.start),
                  height: "32px",
                  background: "#60a5fa",
                  color: "white",
                  borderRadius: "6px",
                  padding: "4px 6px",
                  fontSize: "12px",
                  fontWeight: 500,
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                  cursor: editingId === item.id ? "text" : "grab",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.15)",
                  transition: "background 0.2s, transform 0.1s",
                }}
                onMouseDown={e => onDragStart(e, item)}
                onDoubleClick={() => handleDoubleClick(item)}
              >
                {editingId === item.id ? (
                  <input
                    type="text"
                    value={editValue}
                    onChange={handleEditChange}
                    onBlur={handleEditSave}
                    onKeyDown={handleKeyDown}
                    autoFocus
                    style={{
                      width: "100%",
                      border: "1px solid #d1d5db",
                      borderRadius: "4px",
                      padding: "2px 4px",
                      fontSize: "12px",
                      color: "#111827",
                      background: "#ffffff",
                    }}
                  />
                ) : (
                  item.name
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Timeline;
