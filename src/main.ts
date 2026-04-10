import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // cors
  app.enableCors({
    origin: '*',
    methods: 'GET',
    allowedHeaders: 'Content-Type',
  });

  app.setGlobalPrefix('api');

  const port = process.env.PORT || 5500;
  await app.listen(port);
  console.log(`Server running on port ${port}`);
}
bootstrap();
