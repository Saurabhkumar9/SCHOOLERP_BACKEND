// // main.ts
// import { NestFactory } from '@nestjs/core';
// import { AppModule } from './app.module';
// import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
// import { ConfigModule } from '@nestjs/config';
// // 
// async function bootstrap() {
//   const app = await NestFactory.create(AppModule);

//   ConfigModule.forRoot({
//     isGlobal: true,
//   });

//   app.enableCors();


//   const config = new DocumentBuilder()
//     .setTitle('School ERP API')
//     .setDescription(`
// ## School ERP Backend API

// This API powers the **School ERP system**, providing secure and scalable endpoints for:

// -  Student management
// -  Teacher & staff management
// - Classes, subjects, and attendance
// -  Exams, results, and reports
// -  Authentication & role-based access

// ### Authentication
// Most endpoints require **JWT Bearer Authentication**.

// ### Environments
// - Development
// - Staging
// - Production

// Built with **NestJS**, **PostgreSQL**, and **TypeORM** following production best practices.
//   `)
//     .setVersion('1.0.0')
//     .addBearerAuth(
//       {
//         type: 'http',
//         scheme: 'bearer',
//         bearerFormat: 'JWT',
//       },
//       'access-token',
//     )
//     .build();


//   const document = SwaggerModule.createDocument(app, config);
//   SwaggerModule.setup('api', app, document);

//   const port = process.env.PORT || 3000;
//   await app.listen(port);
// }
// bootstrap();

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('School ERP API')
    .setDescription('School ERP Backend API')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);
}

bootstrap();
