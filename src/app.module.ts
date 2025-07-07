import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './shared/providers/db.module';
import { RootModule } from './modules/root/root.module';
import * as path from 'path';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [path.resolve(`src/env/${process.env.NODE_ENV}.env`)],
    }),
    DatabaseModule,
    RootModule,
  ],
  providers: [],
})
export class AppModule {}
