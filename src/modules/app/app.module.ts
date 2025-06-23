import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ConfigModule } from '@nestjs/config';
import path from 'path';
import { DatabaseModule } from 'src/shared/database/database.module';
import { ConfigValidator } from 'src/validators/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [`src/env/${process.env.NODE_ENV}.env`],
      validationSchema: ConfigValidator,
    }),
    DatabaseModule
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
