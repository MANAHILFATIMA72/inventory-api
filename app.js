const express = require('express');
const client = require('prom-client');
const { calculateRemaining } = require('./stock');

// Default Node.js metrics: CPU, memory, event loop lag and so on.
client.collectDefaultMetrics();

const app = express();
app.use(express.json());

// Tells whether the application is running.
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Inventory API is running' });
});

// Exposes the metrics in the format Prometheus scrapes.
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

// Returns the remaining stock: quantity minus sold.
app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body ?? {};
  try {
    res.json({ quantity, sold, remaining: calculateRemaining(quantity, sold) });
  } catch (err) {
    if (!(err instanceof RangeError)) throw err;
    res.status(400).json({ error: err.message });
  }
});

// Malformed JSON is invalid input too, so answer it with JSON and HTTP 400.
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'request body must be valid JSON' });
  }
  next(err);
});

module.exports = app;
