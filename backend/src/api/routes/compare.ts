import { Router, Request, Response } from 'express';
import { priceComparisonService } from '../../services/priceComparison';
import { AppError } from '../middleware/errorHandler';

const router = Router();

interface CompareRequest {
  platform: string;
  productId?: string;
  title: string;
  currentPrice?: number;
  currency?: string;
}

router.post('/', async (req: Request, res: Response, next) => {
  try {
    const { platform, productId, title, currentPrice, currency }: CompareRequest = req.body;

    // Validation
    if (!platform || !title) {
      throw new AppError(
        'Missing required fields: platform and title are required',
        400,
        'INVALID_REQUEST'
      );
    }

    if (!['amazon', 'flipkart', 'myntra', 'alibaba', 'indiamart'].includes(platform)) {
      throw new AppError(
        'Invalid platform. Supported platforms: amazon, flipkart, myntra, alibaba, indiamart',
        400,
        'INVALID_REQUEST'
      );
    }

    // Call price comparison service
    const result = await priceComparisonService.comparePrices({
      platform,
      productId,
      title,
      currentPrice,
      currency: currency || 'INR',
    });

    res.json(result);
  } catch (error) {
    next(error);
  }
});

export default router;

