# Setup Guide - Price Comparison Extension

## Quick Start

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

### 2. Database Setup

**Install PostgreSQL:**
- Download from https://www.postgresql.org/download/
- Create a database:
```sql
CREATE DATABASE price_comparison;
```

**Run Migrations:**
```bash
psql price_comparison < database/schema.sql
```

### 3. Redis Setup

**Install Redis:**
- Windows: Download from https://github.com/microsoftarchive/redis/releases
- Mac: `brew install redis`
- Linux: `sudo apt-get install redis-server`

**Start Redis:**
```bash
redis-server
```

### 4. Configure Environment Variables

**Backend `.env` file:**
```env
PORT=3000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=price_comparison
DB_USER=your_username
DB_PASSWORD=your_password

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# API Keys (see below)
AMAZON_ACCESS_KEY_ID=
AMAZON_SECRET_ACCESS_KEY=
AMAZON_ASSOCIATE_TAG=
FLIPKART_AFFILIATE_ID=
FLIPKART_AFFILIATE_TOKEN=
```

### 5. Get API Keys

#### Amazon Product Advertising API
1. Sign up at https://affiliate-program.amazon.com/
2. Apply for Product Advertising API access
3. Get your Access Key ID, Secret Access Key, and Associate Tag
4. Add to `.env`

#### Flipkart Affiliate API
1. Sign up at https://affiliate.flipkart.com/
2. Get your Affiliate ID and Token
3. Add to `.env`

### 6. Start Backend Server

```bash
cd backend
npm run dev
```

Server should start on `http://localhost:3000`

### 7. Build Extension

```bash
cd extension
npm run build
```

This creates the `dist` folder with the compiled extension.

### 8. Load Extension in Browser

**Chrome/Edge:**
1. Open `chrome://extensions/` or `edge://extensions/`
2. Enable "Developer mode" (top right)
3. Click "Load unpacked"
4. Select the `extension/dist` folder

**Firefox:**
1. Open `about:debugging`
2. Click "This Firefox"
3. Click "Load Temporary Add-on"
4. Select `extension/dist/manifest.json`

### 9. Test the Extension

1. Visit a product page on Amazon, Flipkart, or Myntra
2. The extension should automatically detect the product
3. A price comparison overlay should appear

## Troubleshooting

### Extension not detecting products
- Check browser console for errors (F12)
- Verify content script is loaded in Extensions page
- Check if you're on a supported platform

### API errors
- Verify backend server is running
- Check database and Redis connections
- Review backend logs for errors
- Verify API keys are correct

### Build errors
- Make sure Node.js 18+ is installed
- Delete `node_modules` and reinstall
- Check TypeScript version compatibility

## Development Workflow

### Backend Development
```bash
cd backend
npm run dev  # Auto-reload on changes
```

### Extension Development
```bash
cd extension
npm run dev  # Watch mode, rebuilds on changes
```

After changes, reload the extension in browser:
- Chrome: Click reload icon on extension card
- Firefox: Reload temporary add-on

## Production Build

### Backend
```bash
cd backend
npm run build
npm start
```

### Extension
```bash
cd extension
npm run build
```

Package the `dist` folder for store submission.

## Next Steps

- Configure API keys for all platforms
- Customize UI colors and branding
- Add more platforms
- Implement price alerts (future feature)
- Deploy backend to cloud (AWS, GCP, Azure)

