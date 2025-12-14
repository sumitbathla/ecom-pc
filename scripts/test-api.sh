#!/bin/bash

# Test script for API endpoints

API_URL=${1:-http://localhost:3000}

echo "Testing API at $API_URL"
echo ""

# Test health endpoint
echo "1. Testing health endpoint..."
curl -s "$API_URL/api/v1/health" | jq '.' || echo "❌ Health check failed"
echo ""

# Test compare endpoint (mock data)
echo "2. Testing compare endpoint..."
curl -s -X POST "$API_URL/api/v1/compare" \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "amazon",
    "title": "iPhone 15 Pro",
    "currentPrice": 134900,
    "currency": "INR"
  }' | jq '.' || echo "❌ Compare endpoint failed"
echo ""

# Test search endpoint
echo "3. Testing search endpoint..."
curl -s -X POST "$API_URL/api/v1/search" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "laptop",
    "platforms": ["amazon", "flipkart"],
    "limit": 3
  }' | jq '.' || echo "❌ Search endpoint failed"
echo ""

echo "✅ API tests complete!"

