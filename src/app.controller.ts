import { Controller, Post } from '@nestjs/common';
import { TelemetryService } from './telemetry.service';

@Controller('api')
export class AppController {
  constructor(private readonly telemetryService: TelemetryService) {}

  @Post('chaos')
  triggerChaos() {
    return this.telemetryService.triggerChaos();
  }
}