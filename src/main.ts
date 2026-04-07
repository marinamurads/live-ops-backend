import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.enableCors({
    origin: '*', 
  });
  
  // Use the cloud provider's port, or 3001 for local development
  await app.listen(process.env.PORT || 3001);
}
bootstrap();