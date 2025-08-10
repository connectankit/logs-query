import React from "react";

export default function FilterBar({ filters, setFilters }) {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const barStyle = {
    marginBottom: "1rem",
    display: "flex",
    gap: "0.75rem",
    flexWrap: "wrap",
    padding: "0.75rem",
    background: "#f8f9fa",
    borderRadius: "6px",
    border: "1px solid #ddd",
    alignItems: "center"
  };

  const labelStyle = {
    fontSize: "0.75rem",
    fontWeight: "bold",
    color: "#555",
    display: "block",
    marginBottom: "2px"
  };

  const inputStyle = {
    padding: "6px 8px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    fontSize: "0.85rem",
    minWidth: "160px"
  };

  return (
    <div style={barStyle}>
      <div>
        <label style={labelStyle}>Search Message</label>
        <input
          style={inputStyle}
          name="message"
          placeholder="e.g. database error"
          value={filters.message || ""}
          onChange={handleChange}
        />
      </div>

      <div>
        <label style={labelStyle}>Level</label>
        <select
          style={inputStyle}
          name="level"
          value={filters.level || ""}
          onChange={handleChange}
        >
          <option value="">All Levels</option>
          <option value="error">Error</option>
          <option value="warn">Warn</option>
          <option value="info">Info</option>
          <option value="debug">Debug</option>
        </select>
      </div>

      <div>
        <label style={labelStyle}>Resource ID</label>
        <input
          style={inputStyle}
          name="resourceId"
          placeholder="e.g. server-1"
          value={filters.resourceId || ""}
          onChange={handleChange}
        />
      </div>

      <div>
        <label style={labelStyle}>Start Time</label>
        <input
          style={inputStyle}
          type="datetime-local"
          name="timestamp_start"
          value={filters.timestamp_start || ""}
          onChange={handleChange}
        />
      </div>

      <div>
        <label style={labelStyle}>End Time</label>
        <input
          style={inputStyle}
          type="datetime-local"
          name="timestamp_end"
          value={filters.timestamp_end || ""}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}
