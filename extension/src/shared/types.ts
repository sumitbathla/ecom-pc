export interface ProductInfo {
  platform: string;
  productId?: string;
  title: string;
  price?: number;
  currency?: string;
  imageUrl?: string;
}

export interface ComparisonResult {
  platform: string;
  productId?: string;
  title: string;
  price: number;
  currency: string;
  availability: string;
  imageUrl?: string;
  productUrl?: string;
  savings?: number;
  savingsPercentage?: number;
  lastUpdated: string;
}

export interface PriceComparisonResponse {
  success: boolean;
  originalProduct: {
    platform: string;
    title: string;
    price?: number;
    currency: string;
  };
  comparisons: ComparisonResult[];
  cheapest?: ComparisonResult;
  cached: boolean;
  timestamp: string;
  error?: {
    code: string;
    message: string;
  };
}

