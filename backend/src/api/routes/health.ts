import { Router, Request, Response } from 'express';
import pool from '../../config/database';
import redisClient from '../../config/redis';
import { platformHealthService } from '../../services/platformHealth';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {
      database: 'unknown',
      redis: 'unknown',
      platforms: {} as Record<string, string>,
    },
  };

  // Check database
  try {
    await pool.query('SELECT 1');
    health.services.database = 'operational';
  } catch (error) {
    health.services.database = 'degraded';
    health.status = 'degraded';
  }

  // Check Redis
  try {
    await redisClient.ping();
    health.services.redis = 'operational';
  } catch (error) {
    health.services.redis = 'degraded';
    health.status = 'degraded';
  }

  // Check platform APIs
  try {
    const platformStatus = await platformHealthService.checkAllPlatforms();
    health.services.platforms = platformStatus;
  } catch (error) {
    // Non-critical, continue
  }

  const statusCode = health.status === 'healthy' ? 200 : 503;
  res.status(statusCode).json(health);
});

export default router;

