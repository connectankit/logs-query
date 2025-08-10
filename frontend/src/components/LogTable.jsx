import React from "react";

export default function LogTable({ logs }) {
  if (!logs.length) return <p style={{ fontStyle: "italic", color: "#888" }}>No logs found.</p>;

  const levelStyles = {
    error: { bg: "#ffe5e5", color: "#b30000", label: "ERROR" },
    warn: { bg: "#fff9e5", color: "#b37400", label: "WARN" },
    info: { bg: "#e5f1ff", color: "#0059b3", label: "INFO" },
    debug: { bg: "#f0f0f0", color: "#555", label: "DEBUG" }
  };

  const badgeStyle = (level) => ({
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: "12px",
    fontSize: "0.75rem",
    fontWeight: "bold",
    backgroundColor: levelStyles[level]?.bg || "#eee",
    color: levelStyles[level]?.color || "#000"
  });

  const tableStyle = {
    borderCollapse: "collapse",
    width: "100%",
    fontFamily: "monospace",
    backgroundColor: "#fff",
    border: "1px solid #ddd",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
  };

  const thStyle = {
    backgroundColor: "#f5f5f5",
    color: "#333",
    padding: "8px",
    textAlign: "left",
    fontWeight: "600",
    borderBottom: "2px solid #ddd"
  };

  const tdStyle = {
    padding: "6px 8px",
    borderBottom: "1px solid #eee",
    fontSize: "0.85rem"
  };

  return (
    <table style={tableStyle}>
      <thead>
        <tr>
          <th style={thStyle}>Timestamp</th>
          <th style={thStyle}>Level</th>
          <th style={thStyle}>Message</th>
          <th style={thStyle}>Resource ID</th>
          <th style={thStyle}>Trace ID</th>
          <th style={thStyle}>Span ID</th>
          <th style={thStyle}>Commit</th>
        </tr>
      </thead>
      <tbody>
        {logs.map((log, idx) => (
          <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? "#fafafa" : "#fff" }}>
            <td style={tdStyle}>{new Date(log.timestamp).toLocaleString()}</td>
            <td style={tdStyle}>
              <span style={badgeStyle(log.level)}>{levelStyles[log.level]?.label || log.level}</span>
            </td>
            <td style={tdStyle}>{log.message}</td>
            <td style={tdStyle}>{log.resourceId}</td>
            <td style={tdStyle}>{log.traceId}</td>
            <td style={tdStyle}>{log.spanId}</td>
            <td style={tdStyle}>{log.commit}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
