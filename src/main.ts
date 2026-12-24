import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ResponseTimeInterceptor } from './common/interceptors/response-time.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Allow requests from the frontend
  app.enableCors();

  // Add /api before all application routes
  app.setGlobalPrefix('api');

  // Measure execution time for every request
  app.useGlobalInterceptors(new ResponseTimeInterceptor());

  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();
