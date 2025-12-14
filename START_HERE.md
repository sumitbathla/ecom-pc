# 🚀 START HERE - Deployment & Testing Guide

Welcome! This guide will help you deploy and test the Price Comparison Extension.

## 📋 Quick Checklist

Before you start, make sure you have:
- [ ] Node.js 18+ installed
- [ ] PostgreSQL installed and running
- [ ] Redis installed and running
- [ ] Code editor (VS Code recommended)

## 🎯 Choose Your Path

### Option 1: Quick Start (5 minutes) ⚡
**For: Quick testing, local development**

👉 **Read:** `QUICK_START.md`

This is the fastest way to get everything running locally.

### Option 2: Full Deployment Guide (15 minutes) 📖
**For: Complete setup, production deployment**

👉 **Read:** `DEPLOYMENT_GUIDE.md`

Comprehensive guide with all details, troubleshooting, and production deployment.

### Option 3: Docker (2 minutes) 🐳
**For: Easy setup with Docker**

```bash
docker-compose up -d
```

Then follow the rest of the setup in `DEPLOYMENT_GUIDE.md`.

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `QUICK_START.md` | ⚡ Fastest way to get running |
| `DEPLOYMENT_GUIDE.md` | 📖 Complete deployment guide |
| `SETUP_GUIDE.md` | 🔧 Detailed setup instructions |
| `TESTING_CHECKLIST.md` | ✅ Testing checklist |
| `README.md` | 📝 Project overview |

## 🛠️ Step-by-Step (Recommended)

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Extension:**
```bash
cd extension
npm install
```

### 2. Setup Database

**Windows:**
```powershell
.\scripts\setup-database.ps1
```

**Mac/Linux:**
```bash
chmod +x scripts/setup-database.sh
./scripts/setup-database.sh
```

### 3. Configure Environment

```bash
cd backend
# Windows: copy .env.example .env
# Mac/Linux: cp .env.example .env
```

Edit `backend/.env` with your database credentials.

### 4. Start Services

**PostgreSQL:**
```bash
# Windows: Usually auto-starts as service
# Mac/Linux: sudo service postgresql start
```

**Redis:**
```bash
redis-server
```

### 5. Start Backend

```bash
cd backend
npm run dev
```

Or use the script:
```bash
# Windows
.\scripts\start-backend.ps1

# Mac/Linux
./scripts/start-backend.sh
```

### 6. Test Backend

Open: http://localhost:3000/api/v1/health

Or run test script:
```bash
# Windows
.\scripts\test-api.ps1

# Mac/Linux
./scripts/test-api.sh
```

### 7. Build Extension

```bash
cd extension
npm run build
```

### 8. Configure Extension API URL

Edit `extension/src/shared/config.ts`:
```typescript
export const API_BASE_URL = 'http://localhost:3000/api/v1';
```

Rebuild:
```bash
npm run build
```

### 9. Load Extension

**Chrome/Edge:**
1. Open `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select `extension/dist` folder

**Firefox:**
1. Open `about:debugging`
2. Click "This Firefox"
3. Click "Load Temporary Add-on"
4. Select `extension/dist/manifest.json`

### 10. Test Extension

1. Visit: https://www.amazon.in/dp/B08XYZ123
2. Extension should detect product
3. Check console (F12) for errors
4. Price comparison overlay should appear

## 🐛 Troubleshooting

### Backend won't start?
- ✅ Check PostgreSQL: `psql -U postgres -c "SELECT 1;"`
- ✅ Check Redis: `redis-cli ping`
- ✅ Check port 3000 is free
- ✅ Verify `.env` file exists

### Extension not working?
- ✅ Check browser console (F12)
- ✅ Verify API URL in `config.ts`
- ✅ Check backend is running
- ✅ Reload extension after changes

### Database errors?
- ✅ Verify PostgreSQL is running
- ✅ Check database exists: `psql -U postgres -l`
- ✅ Verify credentials in `.env`

## 📝 Next Steps

1. ✅ Get API keys for real price data (see `DEPLOYMENT_GUIDE.md`)
2. ✅ Test on all 5 platforms
3. ✅ Create extension icons (see `extension/icons/README.md`)
4. ✅ Complete testing checklist (`TESTING_CHECKLIST.md`)
5. ✅ Deploy to production

## 🆘 Need Help?

- Check `DEPLOYMENT_GUIDE.md` for detailed instructions
- Review `TESTING_CHECKLIST.md` for testing steps
- Check browser console (F12) for errors
- Check backend logs for API errors

## ✨ You're Ready!

Follow the steps above and you'll have the extension running in minutes. Good luck! 🚀

