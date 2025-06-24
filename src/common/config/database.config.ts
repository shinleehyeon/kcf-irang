import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports: [
    ConfigModule.forRoot(),
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const isSSLEnabled = configService.get('DB_IS_SSL_ENABLED') === 'true';

        return {
          dialect: 'postgres',
          host: configService.get('DB_HOST'),
          port: +configService.get('DB_PORT'),
          username: configService.get('DB_USERNAME'),
          password: configService.get('DB_PASSWORD'),
          database: configService.get('DB_NAME'),
          autoLoadModels: true,
          entities: ['dist/**/*.entity{.ts,.js}'],
          synchronize: true,
          charset: 'utf8_general_ci',
          ...(isSSLEnabled && {
            dialectOptions: {
              ssl: {
                require: true,
                rejectUnauthorized: false,
              },
            },
          }),
        };
      },
    }),
  ],
  exports: [SequelizeModule],
})
export class DatabaseModule {}
