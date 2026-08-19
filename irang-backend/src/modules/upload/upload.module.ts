import { Module } from '@nestjs/common';
import { UploadService } from './upload.service';
import { UploadController } from './upload.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { UploadFile } from 'src/shared/entities/uploads/upload-files.entity';
import { Child } from 'src/shared/entities/users/child.entity';

@Module({
  imports: [SequelizeModule.forFeature([UploadFile, Child])],
  controllers: [UploadController],
  providers: [UploadService],
})
export class UploadModule {}
