import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ConfigService } from '@nestjs/config';
import * as cookieParser from 'cookie-parser';
import { Logger, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { SwaggerTheme, SwaggerThemeNameEnum } from 'swagger-themes';

const logger = new Logger('bootstrap');

async function ApiBootstrap(
  app: NestExpressApplication,
  configService: ConfigService,
) {
  app.use(cookieParser());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
      forbidNonWhitelisted: true,
    }),
  );

  app.enableCors({
    origin: [
      'http://localhost:3000',
      'http://127.0.0.1:3000',
      'http://localhost:3001',
      'http://127.0.0.1:3001',
      'https://dash.irang.us',
      'https://irang.us',
      configService.get<string | RegExp>('FRONTEND_URL'),
    ].filter((url): url is string | RegExp => url !== undefined),
    credentials: true,
    allowedHeaders: [
      'Content-Type',
      'Accept',
      'Authorization',
      'Set-Cookie',
      'Cookie',
    ],
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
  });
}

async function SwaggerBootstrap(
  app: NestExpressApplication,
  configService: ConfigService,
) {
  const swaggerTheme = new SwaggerTheme().getBuffer(SwaggerThemeNameEnum.DARK);

  const config = new DocumentBuilder()
    .setTitle(configService.get<string>('NAME'))
    .setDescription(configService.get<string>('DESCRIPTION'))
    .setVersion(configService.get<string>('VERSION'))
    .addCookieAuth('accessToken', { type: 'apiKey', in: 'cookie' })
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api-docs', app, document, {
    jsonDocumentUrl: 'api-docs/json',
    explorer: true,
    yamlDocumentUrl: 'api-docs/yaml',
    customCss: swaggerTheme,
    customfavIcon: 'https://s3.juany.dev/pkg/imgs/maum-irang/big-text.png',
    customSiteTitle: 'IRANG API Swagger',
  });
}

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const configService = app.get(ConfigService);

  ApiBootstrap(app, configService);
  SwaggerBootstrap(app, configService);

  await app.listen(+configService.get('PORT'), () => {
    logger.log(`Server is running on port ${configService.get('PORT')}`);
  });
}
bootstrap();
