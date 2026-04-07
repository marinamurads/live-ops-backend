import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { Cron, CronExpression } from '@nestjs/schedule';
import { TelemetryService } from './telemetry.service';

// Cors true allows our Next.js frontend to connect seamlessly
@WebSocketGateway({ cors: true })
export class TelemetryGateway {
  @WebSocketServer()
  server!: Server;

  constructor(private readonly telemetryService: TelemetryService) {}

  // This Cron job fires exactly every 2 seconds
  @Cron('*/2 * * * * *')
  handleTelemetryTick() {
    const liveData = this.telemetryService.generateTick();
    
    // Broadcast the payload to a channel called 'serverMetrics'
    this.server.emit('serverMetrics', liveData);
    
    // Log in the NestJS terminal so you can watch the pulse
    console.log(`[Telemetry Pulse] Broadcasted to clients at ${new Date().toISOString()}`);
  }
}