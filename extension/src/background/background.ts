import { ProductInfo, PriceComparisonResponse } from '../shared/types';
import { API_BASE_URL } from '../shared/config';

// Cache in browser storage
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

interface CachedData {
  data: PriceComparisonResponse;
  timestamp: number;
}

// Listen for messages from content script
chrome.runtime.onMessage.addListener(
  (message, sender, sendResponse) => {
    if (message.action === 'comparePrices') {
      handlePriceComparison(message.productInfo)
        .then((response) => sendResponse(response))
        .catch((error) => {
          console.error('Price comparison error:', error);
          sendResponse({
            success: false,
            error: {
              code: 'INTERNAL_ERROR',
              message: error.message || 'Failed to compare prices',
            },
            originalProduct: message.productInfo,
            comparisons: [],
          });
        });
      return true; // Keep channel open for async response
    }
  }
);

async function handlePriceComparison(
  productInfo: ProductInfo
): Promise<PriceComparisonResponse> {
  // Check cache first
  const cacheKey = `price_${productInfo.platform}_${productInfo.productId || productInfo.title}`;
  const cached = await getCachedData(cacheKey);

  if (cached && !isExpired(cached)) {
    console.log('PriceCompare: Using cached data');
    return cached.data;
  }

  // Fetch from API
  try {
    const response = await fetch(`${API_BASE_URL}/compare`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(productInfo),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `API error: ${response.status}`);
    }

    const data: PriceComparisonResponse = await response.json();

    // Cache the result
    await setCachedData(cacheKey, data);

    return data;
  } catch (error: any) {
    console.error('API request failed:', error);
    throw error;
  }
}

async function getCachedData(key: string): Promise<CachedData | null> {
  try {
    const result = await chrome.storage.local.get(key);
    return result[key] || null;
  } catch (error) {
    console.error('Error reading cache:', error);
    return null;
  }
}

async function setCachedData(key: string, data: PriceComparisonResponse): Promise<void> {
  try {
    const cachedData: CachedData = {
      data,
      timestamp: Date.now(),
    };
    await chrome.storage.local.set({ [key]: cachedData });
  } catch (error) {
    console.error('Error writing cache:', error);
  }
}

function isExpired(cached: CachedData): boolean {
  return Date.now() - cached.timestamp > CACHE_TTL;
}

// Clean up old cache entries on startup
chrome.runtime.onStartup.addListener(() => {
  cleanupCache();
});

async function cleanupCache(): Promise<void> {
  try {
    const allData = await chrome.storage.local.get(null);
    const now = Date.now();
    const keysToRemove: string[] = [];

    for (const [key, value] of Object.entries(allData)) {
      if (key.startsWith('price_') && value && typeof value === 'object' && 'timestamp' in value) {
        const cached = value as CachedData;
        if (now - cached.timestamp > CACHE_TTL) {
          keysToRemove.push(key);
        }
      }
    }

    if (keysToRemove.length > 0) {
      await chrome.storage.local.remove(keysToRemove);
      console.log(`PriceCompare: Cleaned up ${keysToRemove.length} expired cache entries`);
    }
  } catch (error) {
    console.error('Error cleaning cache:', error);
  }
}

