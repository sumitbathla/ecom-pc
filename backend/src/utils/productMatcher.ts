/**
 * Product matching utilities
 * Uses fuzzy string matching to match products across platforms
 */

export interface Product {
  title: string;
  brand?: string;
  model?: string;
  price?: number;
}

export class ProductMatcher {
  /**
   * Calculate Levenshtein distance between two strings
   */
  private levenshteinDistance(str1: string, str2: string): number {
    const matrix: number[][] = [];

    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i];
    }

    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j;
    }

    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }

    return matrix[str2.length][str1.length];
  }

  /**
   * Calculate similarity score between 0 and 1
   */
  similarity(str1: string, str2: string): number {
    const maxLength = Math.max(str1.length, str2.length);
    if (maxLength === 0) return 1.0;

    const distance = this.levenshteinDistance(
      str1.toLowerCase(),
      str2.toLowerCase()
    );
    return 1 - distance / maxLength;
  }

  /**
   * Normalize product title for comparison
   */
  normalizeTitle(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^\w\s]/g, '') // Remove special characters
      .replace(/\s+/g, ' ') // Normalize whitespace
      .trim();
  }

  /**
   * Match products based on title similarity
   */
  matchProducts(
    sourceProduct: Product,
    targetProducts: Product[],
    threshold: number = 0.7
  ): Product[] {
    const normalizedSource = this.normalizeTitle(sourceProduct.title);
    const matches: Array<{ product: Product; score: number }> = [];

    for (const target of targetProducts) {
      const normalizedTarget = this.normalizeTitle(target.title);
      const score = this.similarity(normalizedSource, normalizedTarget);

      if (score >= threshold) {
        matches.push({ product: target, score });
      }
    }

    // Sort by score (descending)
    matches.sort((a, b) => b.score - a.score);

    return matches.map((m) => m.product);
  }

  /**
   * Extract brand and model from product title
   */
  extractBrandModel(title: string): { brand?: string; model?: string } {
    // Common brand patterns
    const brands = [
      'apple', 'samsung', 'sony', 'lg', 'nike', 'adidas', 'puma',
      'oneplus', 'xiaomi', 'realme', 'oppo', 'vivo', 'motorola',
    ];

    const normalized = title.toLowerCase();
    let brand: string | undefined;
    let model: string | undefined;

    for (const b of brands) {
      if (normalized.includes(b)) {
        brand = b;
        // Try to extract model number (usually after brand)
        const brandIndex = normalized.indexOf(b);
        const afterBrand = title.substring(brandIndex + b.length).trim();
        const modelMatch = afterBrand.match(/(\w+\s*\d+[a-z]*)/i);
        if (modelMatch) {
          model = modelMatch[1].trim();
        }
        break;
      }
    }

    return { brand, model };
  }
}

export const productMatcher = new ProductMatcher();

