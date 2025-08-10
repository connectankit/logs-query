import React, { useState, useEffect } from "react";
import { fetchLogs, addLog } from "./api";
import FilterBar from "./components/FilterBar";
import LogTable from "./components/LogTable";

export default function App() {
  const [logs, setLogs] = useState([]);
  const [filters, setFilters] = useState({});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadLogs = async () => {
    try {
      const data = await fetchLogs(filters);
      setLogs(data);
    } catch (err) {
      setError("⚠ Backend not reachable — make sure it's running.");
    }
  };

  useEffect(() => {
    loadLogs();
  }, [filters]);

  const handleAddDummy = async () => {
    if (loading) return; // prevent spamming
    setLoading(true);
    setError(null);

    try {
      const levels = ["error", "warn", "info", "debug"];
      const messages = [
        "Database connection failed",
        "User login successful",
        "Cache cleared",
        "Timeout while calling API",
        "Memory usage high",
        "New deployment completed"
      ];
      const resources = ["server-1", "server-2", "frontend", "backend", "db-node"];

      const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
      const randomId = () => Math.random().toString(36).substring(2, 8);

      const log = {
        level: randomItem(levels),
        message: randomItem(messages),
        resourceId: randomItem(resources),
        timestamp: new Date().toISOString(),
        traceId: `trace-${randomId()}`,
        spanId: `span-${randomId()}`,
        commit: Math.random().toString(16).substring(2, 9),
        metadata: { example: true, rand: Math.floor(Math.random() * 1000) }
      };

      await addLog(log);
      await loadLogs(); // ensure fresh logs after adding
    } catch (err) {
      setError("⚠ Failed to add log — check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  const pageStyle = {
    padding: "1rem",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f4f6f8",
    minHeight: "100vh"
  };

  const titleStyle = {
    marginBottom: "1rem",
    fontSize: "1.5rem",
    fontWeight: "600",
    color: "#333"
  };

  const buttonStyle = {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "8px 16px",
    border: "none",
    borderRadius: "4px",
    cursor: loading ? "not-allowed" : "pointer",
    fontSize: "0.9rem",
    fontWeight: "500",
    transition: "background-color 0.2s ease",
    marginBottom: "1rem"
  };

  return (
    <div style={pageStyle}>
      <h1 style={titleStyle}>Log Query Interface</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <FilterBar filters={filters} setFilters={setFilters} />
      <button
        onClick={handleAddDummy}
        disabled={loading}
        style={{
          ...buttonStyle,
          backgroundColor: loading ? "#6c757d" : buttonStyle.backgroundColor
        }}
      >
        {loading ? "Adding..." : "➕ Add Dummy Log"}
      </button>
      <LogTable logs={logs} />
    </div>
  );
}
