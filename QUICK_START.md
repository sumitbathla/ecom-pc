# Quick Start Guide - Get Running in 5 Minutes

## Prerequisites Check

✅ Node.js 18+ installed? Run: `node --version`
✅ PostgreSQL installed? Run: `psql --version`
✅ Redis installed? Run: `redis-cli --version`

If any are missing, install them first (see DEPLOYMENT_GUIDE.md).

## Step-by-Step Setup

### 1. Start Services (5 seconds)

**PostgreSQL:**
```bash
# Windows (if service, auto-starts)
# Or: pg_ctl start

# Mac/Linux
sudo service postgresql start
# or: brew services start postgresql
```

**Redis:**
```bash
# Windows
redis-server

# Mac/Linux
redis-server
# or: brew services start redis
```

### 2. Setup Database (1 minute)

**Windows PowerShell:**
```powershell
cd "D:\Projects\E-Commerce Compare Extension"
.\scripts\setup-database.ps1
```

**Mac/Linux:**
```bash
cd "E-Commerce Compare Extension"
chmod +x scripts/setup-database.sh
./scripts/setup-database.sh
```

**Or manually:**
```bash
psql -U postgres -c "CREATE DATABASE price_comparison;"
psql -U postgres -d price_comparison -f database/schema.sql
```

### 3. Configure Backend (30 seconds)

```bash
cd backend
npm install

# Create .env file
# Windows: copy .env.example .env
# Mac/Linux: cp .env.example .env
```

Edit `backend/.env` - Minimum required:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=price_comparison
DB_USER=postgres
DB_PASSWORD=yourpassword
REDIS_HOST=localhost
REDIS_PORT=6379
JWT_SECRET=any-random-string-here
```

### 4. Start Backend (10 seconds)

```bash
cd backend
npm run dev
```

Wait for: `🚀 Server running on port 3000`

### 5. Test Backend (10 seconds)

Open browser: http://localhost:3000/api/v1/health

Or run test script:
```bash
# Windows
.\scripts\test-api.ps1

# Mac/Linux
chmod +x scripts/test-api.sh
./scripts/test-api.sh
```

### 6. Build Extension (30 seconds)

```bash
cd extension
npm install
npm run build
```

### 7. Configure Extension API URL (10 seconds)

Edit `extension/src/shared/config.ts`:
```typescript
export const API_BASE_URL = 'http://localhost:3000/api/v1';
```

Rebuild:
```bash
npm run build
```

### 8. Load Extension (30 seconds)

**Chrome/Edge:**
1. Open `chrome://extensions/`
2. Enable "Developer mode" (top right)
3. Click "Load unpacked"
4. Select: `E-Commerce Compare Extension/extension/dist`

**Firefox:**
1. Open `about:debugging`
2. Click "This Firefox"
3. Click "Load Temporary Add-on"
4. Select: `extension/dist/manifest.json`

### 9. Test Extension (1 minute)

1. Visit: https://www.amazon.in/dp/B08XYZ123 (any product)
2. Extension should detect product
3. Check browser console (F12) for logs
4. Price comparison overlay should appear

## Troubleshooting

**Backend won't start?**
- Check PostgreSQL: `psql -U postgres -c "SELECT 1;"`
- Check Redis: `redis-cli ping`
- Check port 3000 is free

**Extension not working?**
- Check console (F12) for errors
- Verify API URL in `config.ts`
- Check backend is running

**Database errors?**
- Verify database exists: `psql -U postgres -l`
- Check credentials in `.env`

## Using Docker (Alternative)

If you have Docker installed:

```bash
docker-compose up -d
```

This starts PostgreSQL, Redis, and Backend automatically.

## Next Steps

1. ✅ Get API keys for real price data (see DEPLOYMENT_GUIDE.md)
2. ✅ Test on all platforms
3. ✅ Create extension icons
4. ✅ Deploy to production

## Need Help?

- See `DEPLOYMENT_GUIDE.md` for detailed instructions
- See `SETUP_GUIDE.md` for API key setup
- Check browser console (F12) for errors
- Check backend logs for API errors

