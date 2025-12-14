import { amazonService } from './platforms/amazon';
import { flipkartService } from './platforms/flipkart';
import { myntraService } from './platforms/myntra';
import { alibabaService } from './platforms/alibaba';
import { indiamartService } from './platforms/indiamart';

class PlatformHealthService {
  async checkPlatform(platform: string): Promise<string> {
    const services: Record<string, any> = {
      amazon: amazonService,
      flipkart: flipkartService,
      myntra: myntraService,
      alibaba: alibabaService,
      indiamart: indiamartService,
    };

    const service = services[platform];
    if (!service) {
      return 'unknown';
    }

    try {
      // Try a simple health check (if available)
      if (service.healthCheck) {
        await service.healthCheck();
        return 'operational';
      }
      // If no health check method, assume operational
      return 'operational';
    } catch (error) {
      return 'degraded';
    }
  }

  async checkAllPlatforms(): Promise<Record<string, string>> {
    const platforms = ['amazon', 'flipkart', 'myntra', 'alibaba', 'indiamart'];
    const statuses: Record<string, string> = {};

    const promises = platforms.map(async (platform) => {
      const status = await this.checkPlatform(platform);
      statuses[platform] = status;
    });

    await Promise.allSettled(promises);

    return statuses;
  }
}

export const platformHealthService = new PlatformHealthService();

