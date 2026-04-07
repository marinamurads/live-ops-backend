import { Injectable } from '@nestjs/common';

export interface ServerStatus {
  id: string;
  region: string;
  status: 'Healthy' | 'Degraded' | 'Offline';
  latency: number;
  activeUsers: number;
}

@Injectable()
export class TelemetryService {
  private isChaosActive = false;
  
  private servers: ServerStatus[] = [
    { id: 'eu-1', region: 'Frankfurt (EU)', status: 'Healthy', latency: 24, activeUsers: 45020 },
    { id: 'us-e', region: 'Virginia (US-East)', status: 'Healthy', latency: 18, activeUsers: 89300 },
    { id: 'ap-1', region: 'Tokyo (AP-South)', status: 'Healthy', latency: 45, activeUsers: 32100 },
  ];

  // The Chaos Trigger
  public triggerChaos() {
    this.isChaosActive = true;
    
    // Auto-recover back to normal after 10 seconds
    setTimeout(() => {
      this.isChaosActive = false;
    }, 10000);
    
    return { message: 'Chaos mode activated. Global outage initiated.' };
  }

  public generateTick(): ServerStatus[] {
    return this.servers.map((server) => {
      // IF CHAOS IS ACTIVE: Override normal behavior
      if (this.isChaosActive) {
        return {
          ...server,
          latency: 550 + Math.floor(Math.random() * 100), // Massive spike
          status: 'Offline',
          activeUsers: Math.max(0, server.activeUsers - Math.floor(Math.random() * 2000)), // Users panicking and disconnecting
        };
      }

      // NORMAL BEHAVIOR
      const jitter = Math.floor(Math.random() * 11) - 5;
      let currentLatency = Math.max(5, server.latency + jitter);
      
      const isSpiking = Math.random() > 0.9;
      if (isSpiking) currentLatency += 150;

      let currentStatus: 'Healthy' | 'Degraded' | 'Offline' = 'Healthy';
      if (currentLatency > 300) currentStatus = 'Offline';
      else if (currentLatency > 100) currentStatus = 'Degraded';

      const userShift = Math.floor(Math.random() * 500) - 250;

      return {
        ...server,
        latency: currentLatency,
        status: currentStatus,
        activeUsers: Math.max(0, server.activeUsers + userShift),
      };
    });
  }
}