import { Injectable } from '@nestjs/common';
import { APP_NAME } from '../../common/constants/api.constants.js';

@Injectable()
export class HealthService {
  getHealth() {
    return {
      status: 'ok',
      service: APP_NAME,
      timestamp: new Date().toISOString(),
    };
  }
}
