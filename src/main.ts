import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express'; // Bunu ekle

async function bootstrap() {
  // Buradaki tipi NestExpressApplication olarak değiştir
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.enableCors();

  // UPLOADS KLASÖRÜNÜ DIŞARIYA AÇAN SATIR:
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads',
  });

  await app.listen(3000);
}
bootstrap();