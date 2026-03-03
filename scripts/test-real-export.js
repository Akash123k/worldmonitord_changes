#!/usr/bin/env node

/**
 * Real Data Export Test
 * This script fetches ACTUAL data from WorldMonitor endpoints
 * 
 * Usage: node scripts/test-real-export.js
 */

import { execSync } from 'child_process';
import fs from 'fs';

console.log('🌍 WorldMonitor - Testing REAL Data Export\n');
console.log('Checking if development server is running...\n');

// Check if Vite is running on port 3000
try {
  const result = execSync('ss -tlnp | grep ":3000"', { encoding: 'utf8' });
  console.log('✅ Development server detected on port 3000\n');
} catch (error) {
  console.log('❌ Development server NOT running!');
  console.log('First run: npm run dev\n');
  process.exit(1);
}

// List of actual endpoints to test
const endpoints = [
  '/api/version',
  '/api/polymarket/v1/list-markets',
  '/api/oref-alerts/v1/list-alerts',
  '/api/gpsjam/v1/list-jamming',
];

console.log('Testing actual API endpoints:\n');

const results = {};

for (const endpoint of endpoints) {
  try {
    console.log(`Testing ${endpoint}...`);
    
    const output = execSync(`curl -s "http://localhost:3000${endpoint}"`, { 
      encoding: 'utf8',
      timeout: 5000 
    });
    
    // Try to parse as JSON
    try {
      const jsonData = JSON.parse(output);
      results[endpoint] = {
        status: 'success',
        data_type: typeof jsonData,
        is_array: Array.isArray(jsonData),
        has_data: Object.keys(jsonData).length > 0,
        sample: JSON.stringify(jsonData).substring(0, 200) + '...'
      };
      console.log(`  ✅ Success - Type: ${typeof jsonData}, Array: ${Array.isArray(jsonData)}\n`);
    } catch (parseError) {
      results[endpoint] = {
        status: 'invalid_json',
        response: output.substring(0, 200)
      };
      console.log(`  ⚠️  Not valid JSON - Got: ${output.substring(0, 100)}...\n`);
    }
  } catch (error) {
    results[endpoint] = {
      status: 'error',
      error: error.message
    };
    console.log(`  ❌ Failed: ${error.message}\n`);
  }
}

// Summary
console.log('\n📊 Summary:\n');
console.log('Endpoint Results:');
Object.entries(results).forEach(([endpoint, result]) => {
  const icon = result.status === 'success' ? '✅' : result.status === 'invalid_json' ? '⚠️' : '❌';
  console.log(`${icon} ${endpoint}: ${result.status}`);
});

// Save results
const outputFile = 'real-api-test-results.json';
fs.writeFileSync(outputFile, JSON.stringify(results, null, 2));
console.log(`\n💾 Detailed results saved to: ${outputFile}`);

console.log('\n✅ Real API test completed!\n');
