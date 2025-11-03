import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: [
      'http://localhost:4200',  
      'https://solutionssoft.vercel.app',
      'http://192.168.0.194:4000',
      'http://10.0.2.2:4000',
      'exp://192.168.0.194:8081', // Expo Go
      'exp://localhost:8081', // Expo Go local
    ],  
    credentials: true,
  });

  const config = new DocumentBuilder()
    .setTitle('API SoftSolutions')
    .setDescription('Documentação da API')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT || 4000);
}
bootstrap();
