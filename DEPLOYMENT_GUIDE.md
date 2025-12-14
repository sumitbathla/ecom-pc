# Deployment & Testing Guide

## Quick Start - Local Testing

### Step 1: Install Prerequisites

**Required:**
- Node.js 18+ ([Download](https://nodejs.org/))
- PostgreSQL 14+ ([Download](https://www.postgresql.org/download/))
- Redis ([Download](https://redis.io/download))

**Windows:**
- PostgreSQL: Use installer from postgresql.org
- Redis: Download from [microsoftarchive/redis](https://github.com/microsoftarchive/redis/releases) or use WSL

**Mac:**
```bash
brew install postgresql redis
```

**Linux:**
```bash
sudo apt-get update
sudo apt-get install postgresql redis-server
```

### Step 2: Start Services

**PostgreSQL:**
```bash
# Windows (if installed as service, it auto-starts)
# Or start manually:
pg_ctl -D "C:\Program Files\PostgreSQL\14\data" start

# Mac/Linux
sudo service postgresql start
# or
brew services start postgresql
```

**Redis:**
```bash
# Windows
redis-server

# Mac/Linux
redis-server
# or
brew services start redis
```

### Step 3: Create Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE price_comparison;

# Create user (optional)
CREATE USER priceuser WITH PASSWORD 'yourpassword';
GRANT ALL PRIVILEGES ON DATABASE price_comparison TO priceuser;

# Exit psql
\q
```

### Step 4: Run Database Migrations

```bash
# Windows
psql -U postgres -d price_comparison -f database\schema.sql

# Mac/Linux
psql -U postgres -d price_comparison -f database/schema.sql
```

### Step 5: Configure Backend

```bash
cd backend
npm install

# Copy and edit .env file
# Windows: copy .env.example .env
# Mac/Linux: cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=3000
NODE_ENV=development

# Database - Update with your credentials
DB_HOST=localhost
DB_PORT=5432
DB_NAME=price_comparison
DB_USER=postgres
DB_PASSWORD=yourpassword

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# JWT (generate a random string)
JWT_SECRET=your-super-secret-jwt-key-change-this

# API Keys (optional for initial testing)
# Leave empty to test without API integrations
AMAZON_ACCESS_KEY_ID=
AMAZON_SECRET_ACCESS_KEY=
AMAZON_ASSOCIATE_TAG=
FLIPKART_AFFILIATE_ID=
FLIPKART_AFFILIATE_TOKEN=
```

### Step 6: Start Backend Server

```bash
cd backend
npm run dev
```

You should see:
```
🚀 Server running on port 3000
📝 Environment: development
✅ Database connected
✅ Redis connected
```

### Step 7: Test Backend API

Open browser or use curl:
```bash
# Health check
curl http://localhost:3000/api/v1/health

# Or open in browser
http://localhost:3000/api/v1/health
```

### Step 8: Build Extension

```bash
cd extension
npm install
npm run build
```

This creates the `extension/dist` folder.

### Step 9: Load Extension in Browser

**Chrome/Edge:**
1. Open `chrome://extensions/` (or `edge://extensions/`)
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Navigate to `E-Commerce Compare Extension/extension/dist`
5. Select the folder

**Firefox:**
1. Open `about:debugging`
2. Click "This Firefox" in left sidebar
3. Click "Load Temporary Add-on"
4. Navigate to `extension/dist/manifest.json` and select it

### Step 10: Configure Extension API URL

The extension needs to know where your API is. For local testing:

1. Open `extension/dist/background/background.js` (after build)
2. Find: `const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000/api/v1';`
3. Change to: `const API_BASE_URL = 'http://localhost:3000/api/v1';`

Or better: Create a config file (see below).

### Step 11: Test Extension

1. Visit a product page on Amazon, Flipkart, or Myntra
2. The extension should detect the product
3. Check browser console (F12) for any errors
4. A price comparison overlay should appear

## Testing Without API Keys

The extension will work even without API keys, but will show limited results. You can:

1. Test product detection (works without API)
2. Test UI components
3. Test error handling

To get real price data, you'll need API keys (see API Keys section below).

## Production Deployment

### Option 1: Deploy to Cloud (Recommended)

**Backend Deployment (Heroku/Railway/Render):**

1. **Heroku:**
```bash
cd backend
heroku create your-app-name
heroku addons:create heroku-postgresql:hobby-dev
heroku addons:create heroku-redis:hobby-dev
git push heroku main
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-secret
# Add other env vars
```

2. **Railway:**
- Connect GitHub repo
- Add PostgreSQL and Redis services
- Set environment variables in dashboard

3. **Render:**
- Create new Web Service
- Connect GitHub repo
- Add PostgreSQL and Redis
- Set environment variables

**Update Extension:**
- Change `API_BASE_URL` in extension to your deployed URL
- Rebuild extension
- Test with deployed backend

### Option 2: Docker Deployment

See `docker-compose.yml` for local Docker setup.

## API Keys Setup

### Amazon Product Advertising API

1. Go to https://affiliate-program.amazon.com/
2. Sign up for Associates account
3. Apply for Product Advertising API access
4. Get credentials:
   - Access Key ID
   - Secret Access Key
   - Associate Tag
5. Add to `.env`:
```env
AMAZON_ACCESS_KEY_ID=your-key
AMAZON_SECRET_ACCESS_KEY=your-secret
AMAZON_ASSOCIATE_TAG=your-tag-20
AMAZON_REGION=us-east-1
```

### Flipkart Affiliate API

1. Go to https://affiliate.flipkart.com/
2. Sign up for affiliate program
3. Get credentials:
   - Affiliate ID
   - Affiliate Token
4. Add to `.env`:
```env
FLIPKART_AFFILIATE_ID=your-id
FLIPKART_AFFILIATE_TOKEN=your-token
```

## Troubleshooting

### Backend won't start
- Check PostgreSQL is running: `psql -U postgres -c "SELECT 1;"`
- Check Redis is running: `redis-cli ping` (should return PONG)
- Check port 3000 is available
- Check `.env` file exists and has correct values

### Extension not working
- Check browser console (F12) for errors
- Verify extension is loaded (check Extensions page)
- Check API URL is correct in background.js
- Verify backend is running and accessible

### Database connection errors
- Verify PostgreSQL is running
- Check database exists: `psql -U postgres -l`
- Verify credentials in `.env`
- Check PostgreSQL allows connections (check `pg_hba.conf`)

### Redis connection errors
- Verify Redis is running: `redis-cli ping`
- Check Redis port (default 6379)
- Check firewall settings

### API returns errors
- Check API keys are configured (if using real APIs)
- Check rate limits
- Review backend logs
- Test with health endpoint first

## Next Steps

1. ✅ Get API keys for real price data
2. ✅ Test on all 5 platforms
3. ✅ Create extension icons
4. ✅ Deploy to production
5. ✅ Submit to browser stores

