import { getCorsHeaders, isDisallowedOrigin } from './_cors.js';
import { validateApiKey } from './_api-key.js';
import { checkRateLimit } from './_rate-limit.js';

export const config = { runtime: 'edge' };

// Import the RPC handlers to call them directly
// Seismology
import { seismologyHandler } from '../server/worldmonitor/seismology/v1/handler';
// Wildfire
import { wildfireHandler } from '../server/worldmonitor/wildfire/v1/handler';
// Climate
import { climateHandler } from '../server/worldmonitor/climate/v1/handler';
// Prediction
import { predictionHandler } from '../server/worldmonitor/prediction/v1/handler';
// Displacement
import { displacementHandler } from '../server/worldmonitor/displacement/v1/handler';
// Aviation
import { aviationHandler } from '../server/worldmonitor/aviation/v1/handler';
// Research
import { researchHandler } from '../server/worldmonitor/research/v1/handler';
// Unrest
import { unrestHandler } from '../server/worldmonitor/unrest/v1/handler';
// Conflict
import { conflictHandler } from '../server/worldmonitor/conflict/v1/handler';
// Maritime
import { maritimeHandler } from '../server/worldmonitor/maritime/v1/handler';
// Cyber
import { cyberHandler } from '../server/worldmonitor/cyber/v1/handler';
// Economic
import { economicHandler } from '../server/worldmonitor/economic/v1/handler';
// Infrastructure
import { infrastructureHandler } from '../server/worldmonitor/infrastructure/v1/handler';
// Market
import { marketHandler } from '../server/worldmonitor/market/v1/handler';
// News
import { newsHandler } from '../server/worldmonitor/news/v1/handler';
// Intelligence
import { intelligenceHandler } from '../server/worldmonitor/intelligence/v1/handler';
// Military
import { militaryHandler } from '../server/worldmonitor/military/v1/handler';
// Positive Events
import { positiveEventsHandler } from '../server/worldmonitor/positive-events/v1/handler';
// Giving
import { givingHandler } from '../server/worldmonitor/giving/v1/handler';
// Trade
import { tradeHandler } from '../server/worldmonitor/trade/v1/handler';
// Supply Chain
import { supplyChainHandler } from '../server/worldmonitor/supply-chain/v1/handler';

// Context object for handlers (minimal implementation)
const createHandlerContext = () => ({
  request: null,
  url: null,
  headers: {},
});

// Function to fetch data from all available endpoints by calling handlers directly
async function fetchAllData() {
  const allData = {};

  try {
    // Seismology: Earthquakes
    try {
      const result = await seismologyHandler.listEarthquakes({}, createHandlerContext());
      allData['/api/seismology/v1/list-earthquakes'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/seismology/v1/list-earthquakes'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Wildfire: Fire detections
    try {
      const result = await wildfireHandler.listFireDetections({}, createHandlerContext());
      allData['/api/wildfire/v1/list-fire-detections'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/wildfire/v1/list-fire-detections'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Climate: Climate anomalies
    try {
      const result = await climateHandler.listClimateAnomalies({}, createHandlerContext());
      allData['/api/climate/v1/list-climate-anomalies'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/climate/v1/list-climate-anomalies'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Prediction: Prediction markets
    try {
      const result = await predictionHandler.listPredictionMarkets({}, createHandlerContext());
      allData['/api/prediction/v1/list-prediction-markets'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/prediction/v1/list-prediction-markets'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Displacement: Summary
    try {
      const result = await displacementHandler.getDisplacementSummary({}, createHandlerContext());
      allData['/api/displacement/v1/get-displacement-summary'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/displacement/v1/get-displacement-summary'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Aviation: Airport delays
    try {
      const result = await aviationHandler.listAirportDelays({}, createHandlerContext());
      allData['/api/aviation/v1/list-airport-delays'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/aviation/v1/list-airport-delays'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Research: Hacker News items
    try {
      const result = await researchHandler.listHackernewsItems({}, createHandlerContext());
      allData['/api/research/v1/list-hackernews-items'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/research/v1/list-hackernews-items'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Unrest: Unrest events
    try {
      const result = await unrestHandler.listUnrestEvents({}, createHandlerContext());
      allData['/api/unrest/v1/list-unrest-events'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/unrest/v1/list-unrest-events'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Conflict: ACLED events
    try {
      const result = await conflictHandler.listAcledEvents({}, createHandlerContext());
      allData['/api/conflict/v1/list-acled-events'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/conflict/v1/list-acled-events'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Maritime: Vessel snapshot
    try {
      const result = await maritimeHandler.getVesselSnapshot({}, createHandlerContext());
      allData['/api/maritime/v1/get-vessel-snapshot'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/maritime/v1/get-vessel-snapshot'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Cyber: Threats
    try {
      const result = await cyberHandler.listCyberThreats({}, createHandlerContext());
      allData['/api/cyber/v1/list-cyber-threats'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/cyber/v1/list-cyber-threats'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Economic: Macro signals
    try {
      const result = await economicHandler.getMacroSignals({}, createHandlerContext());
      allData['/api/economic/v1/get-macro-signals'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/economic/v1/get-macro-signals'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Infrastructure: Service statuses
    try {
      const result = await infrastructureHandler.listServiceStatuses({}, createHandlerContext());
      allData['/api/infrastructure/v1/list-service-statuses'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/infrastructure/v1/list-service-statuses'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Market: Quotes
    try {
      const result = await marketHandler.listMarketQuotes({}, createHandlerContext());
      allData['/api/market/v1/list-market-quotes'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/market/v1/list-market-quotes'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // News: Feed digest
    try {
      const result = await newsHandler.listFeedDigest({}, createHandlerContext());
      allData['/api/news/v1/list-feed-digest'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/news/v1/list-feed-digest'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Intelligence: Risk scores
    try {
      const result = await intelligenceHandler.getRiskScores({}, createHandlerContext());
      allData['/api/intelligence/v1/get-risk-scores'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/intelligence/v1/get-risk-scores'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Military: Flights
    try {
      const result = await militaryHandler.listMilitaryFlights({}, createHandlerContext());
      allData['/api/military/v1/list-military-flights'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/military/v1/list-military-flights'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Positive Events: Geo events
    try {
      const result = await positiveEventsHandler.listPositiveGeoEvents({}, createHandlerContext());
      allData['/api/positive-events/v1/list-positive-geo-events'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/positive-events/v1/list-positive-geo-events'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Giving: Summary
    try {
      const result = await givingHandler.getGivingSummary({}, createHandlerContext());
      allData['/api/giving/v1/get-giving-summary'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/giving/v1/get-giving-summary'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Trade: Tariff trends
    try {
      const result = await tradeHandler.getTariffTrends({}, createHandlerContext());
      allData['/api/trade/v1/get-tariff-trends'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/trade/v1/get-tariff-trends'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Supply Chain: Chokepoint status
    try {
      const result = await supplyChainHandler.getChokepointStatus({}, createHandlerContext());
      allData['/api/supply-chain/v1/get-chokepoint-status'] = {
        status: 200,
        data: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      allData['/api/supply-chain/v1/get-chokepoint-status'] = {
        status: 'error',
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }

    // Additionally, let's include some of the non-RPC endpoints
    // Since they use external APIs, we'll need to handle them differently
    // For now, we'll just add placeholders for them
    
    // Add data from non-RPC endpoints by calling them separately if needed
    // This would require a more complex implementation to access their internal logic
    // For now, we'll focus on the RPC endpoints which provide most of the core data
    
  } catch (error) {
    console.error('Error fetching data from handlers:', error);
    // Continue execution and return whatever data was collected
  }
  
  return allData;
}

// Function to send collected data to external server
async function sendToExternalServer(data, targetUrl, apiKey) {
  if (!targetUrl) {
    throw new Error('TARGET_SERVER_URL environment variable is required');
  }

  const headers = {
    'Content-Type': 'application/json',
  };

  // Add API key if provided
  if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`;
    // Or use custom header depending on target server requirements
    // headers['X-API-Key'] = apiKey;
  }

  const response = await fetch(targetUrl, {
    method: 'POST',
    headers: headers,
    body: JSON.stringify({
      data: data,
      timestamp: new Date().toISOString(),
      source: 'worldmonitor-export',
      format_version: '1.0'
    })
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
    
    // Import the normalized data fetcher
    const { fetchAllNormalizedData } = await import('./export-data-formatted.js');
    const { events, totalRecords, endpointStats } = await fetchAllNormalizedData();
    
    // Create standardized response format as per user requirements
    const responseData = {
      metadata: {
        generated_at: new Date().toISOString(),
        total_records: totalRecords,
        endpoints_queried: endpointStats.length,
        successful_endpoints: endpointStats.filter(s => s.status === 'success').length,
        failed_endpoints: endpointStats.filter(s => s.status === 'error').length,
        no_data_endpoints: endpointStats.filter(s => s.status === 'no_data').length
      },
      events: events.map(event => ({
        id: event.id,
        title: event.title,
        description: event.description,
        category: event.category,
        timestamp: event.timestamp,
        location: {
          country: event.location.country,
          city: event.location.city,
          latitude: event.location.latitude,
          longitude: event.location.longitude
        },
        ai_analysis: {
          sentiment: event.ai_analysis.sentiment,
          score: event.ai_analysis.score,
          confidence: event.ai_analysis.confidence
        }
      })),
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