import { Router, Request, Response } from 'express';
import { priceComparisonService } from '../../services/priceComparison';
import { AppError } from '../middleware/errorHandler';

const router = Router();

interface SearchRequest {
  query: string;
  platforms?: string[];
  limit?: number;
}

router.post('/', async (req: Request, res: Response, next) => {
  try {
    const { query, platforms, limit = 5 }: SearchRequest = req.body;

    if (!query || query.trim().length === 0) {
      throw new AppError('Search query is required', 400, 'INVALID_REQUEST');
    }

    const supportedPlatforms = ['amazon', 'flipkart', 'myntra', 'alibaba', 'indiamart'];
    const searchPlatforms = platforms || supportedPlatforms;

    // Validate platforms
    const invalidPlatforms = searchPlatforms.filter(
      (p) => !supportedPlatforms.includes(p)
    );
    if (invalidPlatforms.length > 0) {
      throw new AppError(
        `Invalid platforms: ${invalidPlatforms.join(', ')}`,
        400,
        'INVALID_REQUEST'
      );
    }

    const results = await priceComparisonService.searchProducts({
      query: query.trim(),
      platforms: searchPlatforms,
      limit,
    });

    res.json({
      success: true,
      query,
      results,
      count: results.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
});

export default router;

