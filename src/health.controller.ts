import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      status: 'ok',
      app: 'menteyа',
      timestamp: new Date().toISOString(),
    };
  }
}
