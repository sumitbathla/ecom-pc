export interface ProductSearchResult {
  platform: string;
  productId?: string;
  title: string;
  price: number;
  currency: string;
  availability: string;
  imageUrl?: string;
  productUrl?: string;
  lastUpdated: string;
  savings?: number;
  savingsPercentage?: number;
}

export interface PlatformService {
  searchProduct(title: string, productId?: string): Promise<ProductSearchResult | null>;
  search(query: string, limit?: number): Promise<ProductSearchResult[]>;
  healthCheck?(): Promise<void>;
}

