import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app/app.module.js";
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.enableCors({
    origin: "http://localhost:5173",
    credentials: true
  });
  
  app.use(cookieParser());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );
  
  // In dev mode Vite listens automatically
  if (process.env.NODE_ENV === 'production') {
    await app.listen(3000);
  }

  return app;
}

export const viteNodeApp = bootstrap();
