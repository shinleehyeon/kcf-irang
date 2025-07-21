import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './shared/providers/db.module';
import { RootModule } from './modules/root/root.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { UploadModule } from './modules/upload/upload.module';
import { TrainingModule } from './modules/training/training.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { AttendanceModule } from './modules/attendance/attendance.module';
import * as path from 'path';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [path.resolve(`src/env/${process.env.NODE_ENV}.env`)],
    }),
    DatabaseModule,
    RootModule,
    AuthModule,
    UsersModule,
    UploadModule,
    TrainingModule,
    DashboardModule,
    AttendanceModule,
  ],
  providers: [],
})
export class AppModule {}
