# Price Comparison Browser Extension

A browser extension that compares product prices across multiple e-commerce platforms: Amazon, Flipkart, Myntra, Alibaba, and IndiaMART.

## Features

- 🔍 Automatic product detection on supported e-commerce sites
- 💰 Real-time price comparison across 5 platforms
- 🎨 Non-intrusive overlay UI
- ⚡ Fast caching for quick responses
- 🔄 Manual search functionality
- 📱 Responsive design

## Project Structure

```
E-Commerce Compare Extension/
├── backend/              # Backend API (Node.js + Express + TypeScript)
│   ├── src/
│   │   ├── api/         # API routes
│   │   ├── services/    # Business logic & platform integrations
│   │   ├── config/      # Database & Redis configuration
│   │   └── utils/       # Utilities
│   └── package.json
├── extension/           # Browser extension (Manifest V3)
│   ├── src/
│   │   ├── content/    # Content scripts
│   │   ├── background/ # Service worker
│   │   ├── popup/      # Popup UI
│   │   └── shared/     # Shared types
│   └── manifest.json
├── database/           # Database migrations
│   └── migrations/
└── README.md
```

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL 14+
- Redis 6+
- Chrome/Edge/Firefox browser

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

Configure your environment variables:
- Database connection
- Redis connection
- API keys for e-commerce platforms
- JWT secret

### 2. Database Setup

```bash
# Create database
createdb price_comparison

# Run migrations
psql price_comparison < ../database/schema.sql
```

### 3. Start Backend Server

```bash
npm run dev
```

The API will be available at `http://localhost:3000`

### 4. Extension Setup

```bash
cd extension
npm install
npm run build
```

### 5. Load Extension in Browser

1. Open Chrome/Edge and go to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `extension/dist` folder

## API Keys Configuration

### Amazon Product Advertising API
1. Sign up for Amazon Associates
2. Get Access Key ID and Secret Access Key
3. Get your Associate Tag
4. Add to `.env`:
   ```
   AMAZON_ACCESS_KEY_ID=your-key
   AMAZON_SECRET_ACCESS_KEY=your-secret
   AMAZON_ASSOCIATE_TAG=your-tag
   ```

### Flipkart Affiliate API
1. Sign up for Flipkart Affiliate Program
2. Get Affiliate ID and Token
3. Add to `.env`:
   ```
   FLIPKART_AFFILIATE_ID=your-id
   FLIPKART_AFFILIATE_TOKEN=your-token
   ```

### Other Platforms
- Alibaba: Requires Alibaba Open Platform account
- Myntra & IndiaMART: May require web scraping (configured in code)

## Usage

1. Visit a product page on Amazon, Flipkart, Myntra, Alibaba, or IndiaMART
2. The extension automatically detects the product
3. A price comparison overlay appears showing prices from all platforms
4. Click on any platform to view the product

## Development

### Backend
```bash
cd backend
npm run dev      # Development with hot reload
npm run build    # Build for production
npm start        # Run production build
```

### Extension
```bash
cd extension
npm run dev      # Development with watch mode
npm run build    # Build for production
```

## API Endpoints

- `POST /api/v1/compare` - Compare prices for a product
- `POST /api/v1/search` - Search products across platforms
- `GET /api/v1/health` - Health check

## Troubleshooting

### Extension not working
- Check if extension is enabled in browser
- Check browser console for errors
- Verify API base URL in extension code

### API errors
- Verify database and Redis are running
- Check API keys are configured correctly
- Review backend logs for errors

## License

MIT

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

