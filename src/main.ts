import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // supprime les champs non définis dans le DTO
      forbidNonWhitelisted: true, // erreur si champs inconnus
      transform: true, // transforme les types (string → number, Date, etc.)
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
