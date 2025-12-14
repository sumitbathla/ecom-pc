import redisClient from '../config/redis';
import pool from '../config/database';

class CacheService {
  async get(key: string): Promise<any | null> {
    try {
      // Try Redis first
      const cached = await redisClient.get(key);
      if (cached) {
        return JSON.parse(cached);
      }

      // Fallback to database
      const result = await pool.query(
        'SELECT data FROM product_cache WHERE cache_key = $1 AND expires_at > NOW()',
        [key]
      );

      if (result.rows.length > 0) {
        const data = result.rows[0].data;
        // Also store in Redis for faster access
        await redisClient.setEx(key, 600, JSON.stringify(data));
        return data;
      }

      return null;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  }

  async set(key: string, value: any, ttlSeconds: number = 600): Promise<void> {
    try {
      // Store in Redis
      await redisClient.setEx(key, ttlSeconds, JSON.stringify(value));

      // Also store in database for persistence
      const expiresAt = new Date(Date.now() + ttlSeconds * 1000);
      await pool.query(
        `INSERT INTO product_cache (cache_key, data, expires_at)
         VALUES ($1, $2, $3)
         ON CONFLICT (cache_key) 
         DO UPDATE SET data = $2, expires_at = $3`,
        [key, JSON.stringify(value), expiresAt]
      );
    } catch (error) {
      console.error('Cache set error:', error);
      // Non-critical, continue without caching
    }
  }

  async delete(key: string): Promise<void> {
    try {
      await redisClient.del(key);
      await pool.query('DELETE FROM product_cache WHERE cache_key = $1', [key]);
    } catch (error) {
      console.error('Cache delete error:', error);
    }
  }
}

export const cacheService = new CacheService();

