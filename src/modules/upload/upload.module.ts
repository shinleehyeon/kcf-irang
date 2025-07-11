import { Module } from '@nestjs/common';
import { UploadService } from './upload.service';
import { UploadController } from './upload.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { UploadFile } from 'src/shared/entities/uploads/upload-files.entity';

@Module({
  imports: [SequelizeModule.forFeature([UploadFile])],
  controllers: [UploadController],
  providers: [UploadService],
})
export class UploadModule {}
