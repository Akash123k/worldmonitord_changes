import { getCorsHeaders, isDisallowedOrigin } from './_cors.js';
import { validateApiKey } from './_api-key.js';
import { checkRateLimit } from './_rate-limit.js';

export const config = { runtime: 'edge' };

// Import the RPC handlers to call them directly
import { seismologyHandler } from '../server/worldmonitor/seismology/v1/handler';
import { wildfireHandler } from '../server/worldmonitor/wildfire/v1/handler';
import { climateHandler } from '../server/worldmonitor/climate/v1/handler';
import { predictionHandler } from '../server/worldmonitor/prediction/v1/handler';
import { displacementHandler } from '../server/worldmonitor/displacement/v1/handler';
import { aviationHandler } from '../server/worldmonitor/aviation/v1/handler';
import { researchHandler } from '../server/worldmonitor/research/v1/handler';
import { unrestHandler } from '../server/worldmonitor/unrest/v1/handler';
import { conflictHandler } from '../server/worldmonitor/conflict/v1/handler';
import { maritimeHandler } from '../server/worldmonitor/maritime/v1/handler';
import { cyberHandler } from '../server/worldmonitor/cyber/v1/handler';
import { economicHandler } from '../server/worldmonitor/economic/v1/handler';
import { infrastructureHandler } from '../server/worldmonitor/infrastructure/v1/handler';
import { marketHandler } from '../server/worldmonitor/market/v1/handler';
import { newsHandler } from '../server/worldmonitor/news/v1/handler';
import { intelligenceHandler } from '../server/worldmonitor/intelligence/v1/handler';
import { militaryHandler } from '../server/worldmonitor/military/v1/handler';
import { positiveEventsHandler } from '../server/worldmonitor/positive-events/v1/handler';
import { givingHandler } from '../server/worldmonitor/giving/v1/handler';
import { tradeHandler } from '../server/worldmonitor/trade/v1/handler';
import { supplyChainHandler } from '../server/worldmonitor/supply-chain/v1/handler';

// Context object for handlers
const createHandlerContext = () => ({
  request: null,
  url: null,
  headers: {},
});

// Helper function to normalize event data into standard format
function normalizeEvent(event, category, sourceEndpoint) {
  return {
    id: event.id || `${category}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    title: event.title || event.name || event.event_type || `${category} Event`,
    description: event.description || event.details || event.summary || 'No description available',
    category: category,
    timestamp: event.timestamp || event.time || event.date || new Date().toISOString(),
    location: {
      country: event.country || event.location?.country || 'Unknown',
      city: event.city || event.location?.city || 'Unknown',
      latitude: event.latitude || event.lat || event.location?.latitude || event.location?.lat || 0,
      longitude: event.longitude || event.lon || event.lng || event.location?.longitude || event.location?.lng || 0
    },
    ai_analysis: {
      sentiment: event.sentiment || 'neutral',
      score: event.score || event.severity || event.magnitude || 0.5,
      confidence: event.confidence || 0.8
    },
    source: sourceEndpoint,
    raw_data: event // Include original data for reference
  };
}

// Function to fetch and normalize data from all endpoints
async function fetchAllNormalizedData() {
  const allEvents = [];
  let totalRecords = 0;
  const endpointStats = [];

  // List of all endpoints to query with their categories
  const endpoints = [
    { handler: seismologyHandler, method: 'listEarthquakes', category: 'seismology', rpc: {} },
    { handler: wildfireHandler, method: 'listFireDetections', category: 'wildfire', rpc: {} },
    { handler: climateHandler, method: 'listClimateAnomalies', category: 'climate', rpc: {} },
    { handler: conflictHandler, method: 'listEvents', category: 'conflict', rpc: {} },
    { handler: unrestHandler, method: 'listUnrest', category: 'unrest', rpc: {} },
    { handler: militaryHandler, method: 'listBases', category: 'military', rpc: {} },
    { handler: maritimeHandler, method: 'listVessels', category: 'maritime', rpc: {} },
    { handler: aviationHandler, method: 'listFlights', category: 'aviation', rpc: {} },
    { handler: cyberHandler, method: 'listIncidents', category: 'cyber', rpc: {} },
    { handler: economicHandler, method: 'listMarketData', category: 'economic', rpc: {} },
    { handler: marketHandler, method: 'listQuotes', category: 'market', rpc: {} },
    { handler: newsHandler, method: 'listHeadlines', category: 'news', rpc: {} },
    { handler: positiveEventsHandler, method: 'listPositiveGeoEvents', category: 'positive_events', rpc: {} },
    { handler: infrastructureHandler, method: 'listOutages', category: 'infrastructure', rpc: {} },
    { handler: displacementHandler, method: 'listDisplacement', category: 'displacement', rpc: {} },
    { handler: researchHandler, method: 'listResearch', category: 'research', rpc: {} },
    { handler: intelligenceHandler, method: 'listIntelligence', category: 'intelligence', rpc: {} },
    { handler: givingHandler, method: 'listGiving', category: 'giving', rpc: {} },
    { handler: tradeHandler, method: 'listTrade', category: 'trade', rpc: {} },
    { handler: supplyChainHandler, method: 'listSupplyChain', category: 'supply_chain', rpc: {} },
  ];

  // Fetch from each endpoint
  for (const endpoint of endpoints) {
    try {
      const context = createHandlerContext();
      const result = await endpoint.handler[endpoint.method](endpoint.rpc, context);
      
      // Extract events array from result
      const events = result.events || result.data || result.items || (Array.isArray(result) ? result : []);
      
      if (events && events.length > 0) {
        const normalizedEvents = events.map(event => normalizeEvent(event, endpoint.category, `/api/${endpoint.category}/v1/${endpoint.method.toLowerCase()}`));
        allEvents.push(...normalizedEvents);
        totalRecords += normalizedEvents.length;
        
        endpointStats.push({
          endpoint: `/api/${endpoint.category}/v1/${endpoint.method.toLowerCase()}`,
          status: 'success',
          records: normalizedEvents.length,
          timestamp: new Date().toISOString()
        });
      } else {
        endpointStats.push({
          endpoint: `/api/${endpoint.category}/v1/${endpoint.method.toLowerCase()}`,
          status: 'no_data',
          records: 0,
          timestamp: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error(`Error fetching ${endpoint.category}:`, error.message);
      endpointStats.push({
        endpoint: `/api/${endpoint.category}/v1/${endpoint.method.toLowerCase()}`,
        status: 'error',
        error: error.message,
        records: 0,
        timestamp: new Date().toISOString()
      });
    }
  }

  return {
    events: allEvents,
    totalRecords,
    endpointStats
  };
}

// Function to send collected data to external server
async function sendToExternalServer(data, targetUrl, apiKey) {
  if (!targetUrl) {
    throw new Error('TARGET_SERVER_URL environment variable is required');
  }

  const headers = {
    'Content-Type': 'application/json',
  };

  if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`;
  }

  const response = await fetch(targetUrl, {
    method: 'POST',
    headers: headers,
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error(`Failed to send data to external server: ${response.status} ${response.statusText}`);
  }

  return await response.json();
}

export default async function handler(req) {
  const corsHeaders = getCorsHeaders(req, 'GET, POST, OPTIONS');

  if (isDisallowedOrigin(req)) {
    return new Response(JSON.stringify({ error: 'Origin not allowed' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (req.method !== 'GET' && req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }

  const keyCheck = validateApiKey(req);
  if (keyCheck.required && !keyCheck.valid) {
    return new Response(JSON.stringify({ error: keyCheck.error }), {
      status: 401,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }

  const rateLimitResponse = await checkRateLimit(req, corsHeaders);
  if (rateLimitResponse) return rateLimitResponse;

  try {
    console.log('Starting data collection from all endpoints...');
    const { events, totalRecords, endpointStats } = await fetchAllNormalizedData();
    
    // Create standardized response format
    const responseData = {
      metadata: {
        generated_at: new Date().toISOString(),
        total_records: totalRecords,
        endpoints_queried: endpointStats.length,
        successful_endpoints: endpointStats.filter(s => s.status === 'success').length,
        failed_endpoints: endpointStats.filter(s => s.status === 'error').length,
        no_data_endpoints: endpointStats.filter(s => s.status === 'no_data').length
      },
      events: events,
      endpoint_statistics: endpointStats
    };
    
    // Send to external server if configured
    const targetServerUrl = process.env.TARGET_SERVER_URL;
    const targetServerApiKey = process.env.TARGET_SERVER_API_KEY;
    
    if (targetServerUrl) {
      console.log('Sending collected data to external server...');
      const result = await sendToExternalServer(responseData, targetServerUrl, targetServerApiKey);
      
      return new Response(JSON.stringify({
        message: 'Data collected and sent to external server successfully',
        metadata: responseData.metadata,
        sent_to: targetServerUrl,
        external_response: result
      }), {
        status: 200,
        headers: { 
          'Content-Type': 'application/json', 
          ...corsHeaders,
          'Cache-Control': 'no-store'
        },
      });
    } else {
      // Return the collected data in standard format
      return new Response(JSON.stringify(responseData), {
        status: 200,
        headers: { 
          'Content-Type': 'application/json', 
          ...corsHeaders,
          'Cache-Control': 'no-store'
        },
      });
    }
  } catch (error) {
    console.error('Error in export-data endpoint:', error);
    return new Response(JSON.stringify({ 
      error: 'Failed to collect or send data',
      details: error.message 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  }
}
