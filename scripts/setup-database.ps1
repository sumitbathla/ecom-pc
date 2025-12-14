# Database setup script for Windows PowerShell

Write-Host "Setting up database..." -ForegroundColor Cyan

# Check if PostgreSQL is installed
$psqlPath = Get-Command psql -ErrorAction SilentlyContinue
if (-not $psqlPath) {
    Write-Host "❌ PostgreSQL is not installed or not in PATH." -ForegroundColor Red
    Write-Host "Please install PostgreSQL and add it to your PATH." -ForegroundColor Yellow
    exit 1
}

# Get database credentials
$DB_USER = Read-Host "PostgreSQL username (default: postgres)"
if ([string]::IsNullOrWhiteSpace($DB_USER)) {
    $DB_USER = "postgres"
}

$DB_PASSWORD = Read-Host "PostgreSQL password" -AsSecureString
$DB_PASSWORD_PLAIN = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
    [Runtime.InteropServices.Marshal]::SecureStringToBSTR($DB_PASSWORD)
)

$DB_NAME = Read-Host "Database name (default: price_comparison)"
if ([string]::IsNullOrWhiteSpace($DB_NAME)) {
    $DB_NAME = "price_comparison"
}

# Set environment variable for password
$env:PGPASSWORD = $DB_PASSWORD_PLAIN

# Create database
Write-Host "Creating database..." -ForegroundColor Cyan
& psql -U $DB_USER -c "CREATE DATABASE $DB_NAME;" 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Database may already exist, continuing..." -ForegroundColor Yellow
}

# Run migrations
Write-Host "Running migrations..." -ForegroundColor Cyan
$schemaPath = Join-Path $PSScriptRoot "..\database\schema.sql"
& psql -U $DB_USER -d $DB_NAME -f $schemaPath

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Database setup complete!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Add these to your backend\.env file:" -ForegroundColor Cyan
    Write-Host "DB_HOST=localhost"
    Write-Host "DB_PORT=5432"
    Write-Host "DB_NAME=$DB_NAME"
    Write-Host "DB_USER=$DB_USER"
    Write-Host "DB_PASSWORD=$DB_PASSWORD_PLAIN"
} else {
    Write-Host "❌ Database setup failed. Please check your credentials." -ForegroundColor Red
    exit 1
}

# Clear password from environment
Remove-Item Env:\PGPASSWORD

