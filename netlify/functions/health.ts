/**
 * Netlify Function: Health Check
 * Returns basic site health and configuration info
 * Accessible from all IP addresses
 */

interface HealthResponse {
  status: string;
  timestamp: string;
  site: string;
  version: string;
}

export async function handler(event: any, context: any): Promise<HealthResponse & { headers?: Record<string, string> }> {
  // Allow all HTTP methods
  const method = event.httpMethod || 'GET';

  const response: HealthResponse = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    site: 'Herbal Glow Apothecary',
    version: '1.0.0'
  };

  // Log request info for debugging (but don't block based on IP)
  console.log(`Health check ${method} request from IP: ${event.headers['x-nf-client-connection-ip'] || 'unknown'}`);

  return {
    ...response,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-cache'
    }
  };
}