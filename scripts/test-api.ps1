# Test script for API endpoints (PowerShell)

param(
    [string]$API_URL = "http://localhost:3000"
)

Write-Host "Testing API at $API_URL" -ForegroundColor Cyan
Write-Host ""

# Test health endpoint
Write-Host "1. Testing health endpoint..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "$API_URL/api/v1/health" -Method Get
    $response | ConvertTo-Json -Depth 10
} catch {
    Write-Host "❌ Health check failed: $_" -ForegroundColor Red
}
Write-Host ""

# Test compare endpoint
Write-Host "2. Testing compare endpoint..." -ForegroundColor Yellow
try {
    $body = @{
        platform = "amazon"
        title = "iPhone 15 Pro"
        currentPrice = 134900
        currency = "INR"
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$API_URL/api/v1/compare" -Method Post -Body $body -ContentType "application/json"
    $response | ConvertTo-Json -Depth 10
} catch {
    Write-Host "❌ Compare endpoint failed: $_" -ForegroundColor Red
}
Write-Host ""

# Test search endpoint
Write-Host "3. Testing search endpoint..." -ForegroundColor Yellow
try {
    $body = @{
        query = "laptop"
        platforms = @("amazon", "flipkart")
        limit = 3
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$API_URL/api/v1/search" -Method Post -Body $body -ContentType "application/json"
    $response | ConvertTo-Json -Depth 10
} catch {
    Write-Host "❌ Search endpoint failed: $_" -ForegroundColor Red
}
Write-Host ""

Write-Host "✅ API tests complete!" -ForegroundColor Green

