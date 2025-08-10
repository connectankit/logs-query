const API_BASE = "http://localhost:3000"; // Or 3000, if that's where your backend runs

export async function fetchLogs(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, val]) => {
    if (val) params.append(key, val);
  });
  const res = await fetch(`${API_BASE}/logs?${params.toString()}`);
  if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
  return res.json();
}

export async function addLog(log) {
  const res = await fetch(`${API_BASE}/logs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(log)
  });
  if (!res.ok) throw new Error(`Add log failed: ${res.status}`);
  return res.json();
}
