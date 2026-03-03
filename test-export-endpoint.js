// Test script for export-data endpoint
// Run with: node test-export-endpoint.js

import { fetchAllData } from './api/export-data.js';

console.log('Testing WorldMonitor Export Endpoint...\n');

try {
  const allData = await fetchAllData();
  
  console.log('Export endpoint test successful!');
  console.log('Data collected from', Object.keys(allData).length, 'endpoints\n');
  
  // Show summary of what was collected
  Object.entries(allData).forEach(([endpoint, data]) => {
    if (data.status === 200) {
      console.log(`✓ ${endpoint} - Success (${JSON.stringify(data.data).length} bytes)`);
    } else {
      console.log(`✗ ${endpoint} - Error: ${data.error || 'Unknown error'}`);
    }
  });
  
  console.log('\nFull data:', JSON.stringify(allData, null, 2));
} catch (error) {
  console.error('Error testing export endpoint:', error.message);
  process.exit(1);
}
