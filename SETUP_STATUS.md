# Setup Status - What's Done & What's Next

## ✅ Completed Steps

### 1. Dependencies Installed
- ✅ Backend dependencies installed (`backend/node_modules`)
- ✅ Extension dependencies installed (`extension/node_modules`)

### 2. Extension Built
- ✅ Extension built successfully
- ✅ Output in `extension/dist/` folder
- ✅ API URL configured for localhost:3000

### 3. Configuration Files
- ✅ `.env` file created (needs your database credentials)
- ✅ Extension config set to `http://localhost:3000/api/v1`

## ⚠️ Needs Your Action

### Database Setup Required

**Option 1: Using Docker (Recommended - Easiest)**

1. **Start Docker Desktop** (if not running)
   - Open Docker Desktop application
   - Wait for it to fully start

2. **Start Database Services:**
   ```powershell
   cd "D:\Projects\E-Commerce Compare Extension"
   docker-compose up -d postgres redis
   ```

3. **Wait 10 seconds** for services to start, then run migrations:
   ```powershell
   docker exec -i price-comparison-db psql -U postgres -d price_comparison < database\schema.sql
   ```

**Option 2: Using Local PostgreSQL**

1. **Install PostgreSQL** (if not installed):
   - Download from: https://www.postgresql.org/download/windows/
   - Install with default settings
   - Remember the password you set for 'postgres' user

2. **Start PostgreSQL service:**
   ```powershell
   # Usually auto-starts, or:
   Get-Service postgresql* | Start-Service
   ```

3. **Create database:**
   ```powershell
   psql -U postgres
   # Then in psql:
   CREATE DATABASE price_comparison;
   \q
   ```

4. **Run migrations:**
   ```powershell
   psql -U postgres -d price_comparison -f database\schema.sql
   ```

5. **Update `.env` file** with your PostgreSQL password:
   ```
   DB_PASSWORD=your_actual_password
   ```

### Redis Setup

**Option 1: Using Docker (if using Docker Compose above)**
- Already included in docker-compose.yml

**Option 2: Install Redis Locally**
- Download from: https://github.com/microsoftarchive/redis/releases
- Or use WSL: `wsl --install` then `sudo apt-get install redis-server`
- Start: `redis-server`

**Option 3: Skip Redis (for testing)**
- Backend will work without Redis, but caching won't work
- You can test the extension without Redis

## 🚀 Next Steps After Database Setup

### 1. Start Backend Server
```powershell
cd "D:\Projects\E-Commerce Compare Extension\backend"
npm run dev
```

You should see:
```
🚀 Server running on port 3000
✅ Database connected
✅ Redis connected
```

### 2. Test Backend API
Open in browser: http://localhost:3000/api/v1/health

Or run test script:
```powershell
.\scripts\test-api.ps1
```

### 3. Load Extension in Browser

**Chrome/Edge:**
1. Open `chrome://extensions/` (or `edge://extensions/`)
2. Enable "Developer mode" (toggle top right)
3. Click "Load unpacked"
4. Navigate to: `D:\Projects\E-Commerce Compare Extension\extension\dist`
5. Select the folder

**Firefox:**
1. Open `about:debugging`
2. Click "This Firefox"
3. Click "Load Temporary Add-on"
4. Select: `extension\dist\manifest.json`

### 4. Test Extension
1. Visit: https://www.amazon.in/dp/B08XYZ123 (any product)
2. Extension should detect product
3. Check browser console (F12) for logs
4. Price comparison overlay should appear

## 📝 Current Configuration

**Backend `.env`:**
- Database: `localhost:5432/price_comparison`
- User: `postgres`
- Password: `postgres` (update if different)
- Redis: `localhost:6379`

**Extension:**
- API URL: `http://localhost:3000/api/v1`
- Built and ready in `extension/dist/`

## 🐛 Troubleshooting

**Docker not starting?**
- Make sure Docker Desktop is installed and running
- Check Docker Desktop status in system tray

**PostgreSQL connection errors?**
- Verify PostgreSQL is running
- Check password in `.env` matches your PostgreSQL password
- Try: `psql -U postgres -c "SELECT 1;"` to test connection

**Extension not loading?**
- Make sure you selected the `dist` folder, not the `extension` folder
- Check browser console (F12) for errors
- Verify backend is running first

## ✨ You're Almost There!

Just need to:
1. Set up database (Docker or local PostgreSQL)
2. Start backend server
3. Load extension in browser
4. Test it!

Good luck! 🚀
