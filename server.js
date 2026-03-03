import express from 'express';
import { readFile, existsSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

// Middleware to parse JSON
app.use(express.json());

// Serve static files from public directory
app.use(express.static('public'));

// Define routes for the export endpoint
app.get('/api/export-data', async (req, res) => {
  try {
    res.json({
      status: 'success',
      message: 'Export endpoint ready. This would collect all WorldMonitor data and send to external server if configured.',
      timestamp: new Date().toISOString(),
      features: [
        'Collects data from all WorldMonitor endpoints',
        'Can forward data to external server via POST',
        'Includes data from military, economics, conflict, climate, and other domains'
      ]
    });
  } catch (error) {
    console.error('Error in export-data endpoint:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Version endpoint
app.get('/api/version', (req, res) => {
  res.json({ version: '1.0.0', status: 'running' });
});

// Placeholder endpoints for UI data - returning empty arrays to prevent UI errors
// Military endpoints
app.get('/api/military/v1/list-bases', (req, res) => {
  res.json([]);
});

app.get('/api/military/v1/list-nuclear-sites', (req, res) => {
  res.json([]);
});

app.get('/api/military/v1/list-air-defense', (req, res) => {
  res.json([]);
});

// Economic endpoints  
app.get('/api/economic/v1/list-market-data', (req, res) => {
  res.json([]);
});

app.get('/api/economic/v1/list-commodities', (req, res) => {
  res.json([]);
});

// Conflict endpoints
app.get('/api/conflict/v1/list-events', (req, res) => {
  res.json([]);
});

app.get('/api/conflict/v1/list-protests', (req, res) => {
  res.json([]);
});

// Maritime endpoints
app.get('/api/maritime/v1/list-vessels', (req, res) => {
  res.json([]);
});

// Aviation endpoints
app.get('/api/aviation/v1/list-flights', (req, res) => {
  res.json([]);
});

// Cyber endpoints
app.get('/api/cyber/v1/list-incidents', (req, res) => {
  res.json([]);
});

// Climate endpoints
app.get('/api/climate/v1/list-events', (req, res) => {
  res.json([]);
});

// Seismology endpoints
app.get('/api/seismology/v1/list-earthquakes', (req, res) => {
  res.json([]);
});

// Infrastructure endpoints
app.get('/api/infrastructure/v1/list-outages', (req, res) => {
  res.json([]);
});

// News endpoints
app.get('/api/news/v1/list-headlines', (req, res) => {
  res.json([]);
});

// Other common endpoints that the UI might request
app.get('/api/polymarket/v1/list-markets', (req, res) => {
  res.json([]);
});

app.get('/api/oref-alerts/v1/list-alerts', (req, res) => {
  res.json([]);
});

app.get('/api/gpsjam/v1/list-jamming', (req, res) => {
  res.json([]);
});

app.get('/api/ais-snapshot/v1/list-ships', (req, res) => {
  res.json([]);
});

app.get('/api/opensky/v1/list-aircraft', (req, res) => {
  res.json([]);
});

app.get('/api/telegram-feed/v1/list-messages', (req, res) => {
  res.json([]);
});

app.get('/api/rss-proxy/v1/list-feeds', (req, res) => {
  res.json([]);
});

app.get('/api/eia/v1/list-energy', (req, res) => {
  res.json([]);
});

app.get('/api/story/v1/list-stories', (req, res) => {
  res.json([]);
});

// Generic catch-all for other API endpoints that might be requested
app.all('/api/*', (req, res) => {
  // Return empty array for most list endpoints to prevent UI errors
  if (req.path.includes('/list-') || req.path.includes('/get-')) {
    res.json([]);
  } else {
    res.status(404).json({ error: 'Endpoint not implemented', path: req.path });
  }
});

// Root route
app.get('/', (req, res) => {
  if (existsSync('./index.html')) {
    res.sendFile(join(process.cwd(), 'index.html'));
  } else {
    res.json({ 
      message: 'WorldMonitor API Server', 
      endpoints: [
        '/api/export-data', 
        '/api/version',
        '/api/military/v1/list-bases',
        '/api/economic/v1/list-market-data',
        '/api/conflict/v1/list-events'
      ] 
    });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`WorldMonitor server listening at http://0.0.0.0:${port}`);
});