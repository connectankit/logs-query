/**
 * Simple JSON-file-backed DB.
 * - data file: logs.json (array of log objects)
 * - Implements read, append, and query with in-memory filtering.
 *
 * Note: This implementation is fine for small assessment usage.
 * For concurrent writes in production you'd need a robust locking/queue.
 */

const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.join(__dirname, 'logs.json');

async function ensureFile() {
  try {
    await fs.access(DATA_FILE);
  } catch (e) {
    // file doesn't exist — create with empty array
    await fs.writeFile(DATA_FILE, '[]', 'utf8');
  }
}

async function readAll() {
  await ensureFile();
  const raw = await fs.readFile(DATA_FILE, 'utf8');
  try {
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr;
  } catch (e) {
    console.error('Failed to parse logs.json, resetting to []', e);
    await fs.writeFile(DATA_FILE, '[]', 'utf8');
    return [];
  }
}

/**
 * Append a log and persist.
 * We read-modify-write; this is simple but okay for the assessment.
 * Returns the saved log (with no changes).
 */
async function appendLog(log) {
  const all = await readAll();
  all.push(log);
  await fs.writeFile(DATA_FILE, JSON.stringify(all, null, 2), 'utf8');
  return log;
}

/**
 * Query logs using filters (AND logic). Performs:
 * - case-insensitive full-text search on message
 * - equality filters on level, resourceId, traceId, spanId, commit
 * - timestamp range filter (ISO 8601 strings)
 * - sorts result in reverse-chronological by timestamp (newest first)
 */
async function queryLogs(filters = {}) {
  const all = await readAll();

  const {
    level,
    message,
    resourceId,
    timestamp_start,
    timestamp_end,
    traceId,
    spanId,
    commit
  } = filters;

  const msgLower = typeof message === 'string' ? message.toLowerCase() : null;

  const filtered = all.filter((item) => {
    // level
    if (level && String(item.level) !== String(level)) return false;

    // message full-text, case-insensitive
    if (msgLower) {
      const m = item.message ? String(item.message).toLowerCase() : '';
      if (!m.includes(msgLower)) return false;
    }

    // resourceId
    if (resourceId && String(item.resourceId) !== String(resourceId)) return false;

    // traceId
    if (traceId && String(item.traceId) !== String(traceId)) return false;

    // spanId
    if (spanId && String(item.spanId) !== String(spanId)) return false;

    // commit
    if (commit && String(item.commit) !== String(commit)) return false;

    // timestamp range
    if (timestamp_start || timestamp_end) {
      const ts = new Date(item.timestamp).getTime();
      if (Number.isNaN(ts)) return false;
      if (timestamp_start) {
        const start = new Date(timestamp_start).getTime();
        if (Number.isNaN(start)) return false;
        if (ts < start) return false;
      }
      if (timestamp_end) {
        const end = new Date(timestamp_end).getTime();
        if (Number.isNaN(end)) return false;
        if (ts > end) return false;
      }
    }

    return true;
  });

  // sort reverse-chronological by timestamp (newest first)
  filtered.sort((a, b) => {
    const ta = new Date(a.timestamp).getTime() || 0;
    const tb = new Date(b.timestamp).getTime() || 0;
    return tb - ta;
  });

  return filtered;
}

module.exports = {
  readAll,
  appendLog,
  queryLogs
};
