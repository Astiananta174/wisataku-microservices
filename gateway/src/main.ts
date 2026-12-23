
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('WisataKu API Gateway')
    .setDescription(
      'Dokumentasi API Gateway untuk layanan destinasi wisata pada sistem WisataKu Microservices.',
    )
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 3000);

  console.log('API Gateway berjalan pada http://localhost:3000');
  console.log('Swagger tersedia pada http://localhost:3000/api/docs');
}

void bootstrap();