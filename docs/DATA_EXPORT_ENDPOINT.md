# WorldMonitor Data Export Endpoint

This document describes the `/api/export-data` endpoint that allows you to collect data from all WorldMonitor endpoints and send it to an external server.

## Overview

The `/api/export-data` endpoint serves two purposes:

1. **Data Collection**: Collects data from all available WorldMonitor endpoints in a single request
2. **Data Export**: Optionally forwards collected data to an external server via POST request

## Endpoint

```
GET /api/export-data
POST /api/export-data
```

## Authentication

The endpoint respects the same authentication as other WorldMonitor endpoints:
- Browser requests from trusted origins don't require an API key
- Desktop app and other origins require a valid `X-WorldMonitor-Key` header
- Rate limiting applies (300 requests per minute per IP)

## Configuration

The endpoint uses the following environment variables:

- `TARGET_SERVER_URL`: (Optional) The URL to send collected data to
- `TARGET_SERVER_API_KEY`: (Optional) API key for authenticating with the target server
- Other WorldMonitor environment variables for data collection

## Response Format

### When no external server is configured

```json
{
  "message": "Data collection completed",
  "endpoints_collected": 25,
  "summary": {
    "/api/seismology/v1/list-earthquakes": {
      "status": 200,
      "has_data": true,
      "timestamp": "2023-10-27T10:30:00.000Z"
    },
    "/api/military/v1/list-military-flights": {
      "status": 200,
      "has_data": true,
      "timestamp": "2023-10-27T10:30:00.000Z"
    }
  },
  "data": {
    // Full data only included if ?include_full_data=true
  }
}
```

### When external server is configured

```json
{
  "message": "Data collected and sent to external server successfully",
  "endpoints_collected": 25,
  "sent_to": "https://your-target-server.com/webhook",
  "external_response": {
    // Response from external server
  }
}
```

## Query Parameters

- `include_full_data=true`: Include the full collected data in the response (use with caution as this can be large)

## Data Collected

The endpoint collects data from these endpoints:

### Seismology
- `/api/seismology/v1/list-earthquakes` - Earthquake data

### Wildfire
- `/api/wildfire/v1/list-fire-detections` - Fire detection data

### Climate
- `/api/climate/v1/list-climate-anomalies` - Climate anomaly data

### Military
- `/api/military/v1/list-military-flights` - Military aircraft tracking
- `/api/military/v1/list-military-bases` - Military base locations
- `/api/military/v1/get-theater-posture` - Military posture data

### Aviation
- `/api/aviation/v1/list-airport-delays` - Airport delay information

### Market & Economics
- `/api/market/v1/list-market-quotes` - Market quotes
- `/api/economic/v1/get-macro-signals` - Economic signals
- `/api/economic/v1/get-fred-series` - FRED economic data

### Conflict & Security
- `/api/conflict/v1/list-acled-events` - Conflict events
- `/api/unrest/v1/list-unrest-events` - Unrest events

### Maritime
- `/api/maritime/v1/get-vessel-snapshot` - Vessel tracking data

### Cyber
- `/api/cyber/v1/list-cyber-threats` - Cyber threat data

### Infrastructure
- `/api/infrastructure/v1/list-service-statuses` - Service status information

### News
- `/api/news/v1/list-feed-digest` - News feed digest

### Intelligence
- `/api/intelligence/v1/get-risk-scores` - Risk score data

### Supply Chain
- `/api/supply-chain/v1/get-chokepoint-status` - Supply chain chokepoint status

### And more...

## Usage Examples

### Collect data locally
```bash
curl -X GET "https://worldmonitor.app/api/export-data"
```

### Collect data with full payload
```bash
curl -X GET "https://worldmonitor.app/api/export-data?include_full_data=true"
```

### Configure automatic export to external server

Set these environment variables in your deployment:
```
TARGET_SERVER_URL=https://your-server.com/webhook
TARGET_SERVER_API_KEY=your-api-key
```

Then a GET request to `/api/export-data` will collect the data and automatically send it to your server.

## Data Format

The exported data follows this structure:
- Each endpoint's data is stored under its API path
- Each entry includes status, data, and timestamp
- The data format matches the original endpoint's response format

## Rate Limiting

The endpoint is subject to the same rate limiting as other WorldMonitor endpoints (300 requests per minute per IP). Due to the extensive data collection, this endpoint can be resource-intensive, so use accordingly.