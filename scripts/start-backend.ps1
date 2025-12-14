# Start backend server script

Write-Host "Starting backend server..." -ForegroundColor Cyan

# Check if .env exists
if (-not (Test-Path "backend\.env")) {
    Write-Host "❌ .env file not found!" -ForegroundColor Red
    Write-Host "Please create backend\.env from backend\.env.example" -ForegroundColor Yellow
    exit 1
}

# Check if node_modules exists
if (-not (Test-Path "backend\node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    Set-Location backend
    npm install
    Set-Location ..
}

# Start server
Write-Host "Starting server on http://localhost:3000" -ForegroundColor Green
Set-Location backend
npm run dev

