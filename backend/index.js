const express = require('express');
const cors = require('cors');
const db = require('./db');
const { validateLog } = require('./validation');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// POST /logs - ingest a single log entry
app.post('/logs', async (req, res) => {
  try {
    const log = req.body;
    const { valid, errors } = validateLog(log);
    if (!valid) return res.status(400).json({ error: 'Validation failed', details: errors });

    const saved = await db.appendLog(log);
    return res.status(201).json(saved);
  } catch (err) {
    console.error('POST /logs error:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /logs - retrieve logs with optional filters (all combinable via AND)
app.get('/logs', async (req, res) => {
  
  try {
    // Query params
    const {
      level,
      message,
      resourceId,
      timestamp_start,
      timestamp_end,
      traceId,
      spanId,
      commit,
      // pagination optional (not required by spec but helps)
      limit,
      offset
    } = req.query;

    const filters = {
      level,
      message,
      resourceId,
      timestamp_start,
      timestamp_end,
      traceId,
      spanId,
      commit
    };

    const results = await db.queryLogs(filters);

    // optional simple pagination
    const off = Math.max(0, parseInt(offset || '0', 10));
    const lim = Number.isNaN(parseInt(limit)) ? results.length : Math.max(0, parseInt(limit, 10));
    const sliced = results.slice(off, lim ? off + lim : undefined);

    return res.status(200).json(sliced);
  } catch (err) {
    console.error('GET /logs error:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// health
app.get('/', (req, res) => res.send({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`Log ingest API listening on http://localhost:${PORT}`);
});
