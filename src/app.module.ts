import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { TelemetryGateway } from './telemetry.gateway';
import { TelemetryService } from './telemetry.service';
import { AppController } from './app.controller';

@Module({
  imports: [ScheduleModule.forRoot()],
  controllers: [AppController],
  providers: [TelemetryGateway, TelemetryService],
})
export class AppModule {}
