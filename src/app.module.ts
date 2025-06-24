import { Module } from '@nestjs/common';
import { RootController } from './presentation/controllers/root.controller';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './common/config/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
  ],
  controllers: [RootController],
  providers: [],
})
export class AppModule {}
