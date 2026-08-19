import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as AWS from 'aws-sdk';
import { FileRequest } from './dto/upload.dto';
import { v4 as uuidv4 } from 'uuid';
import { InjectModel } from '@nestjs/sequelize';
import { UploadFile } from 'src/shared/entities/uploads/upload-files.entity';
import { Child } from 'src/shared/entities/users/child.entity';

@Injectable()
export class UploadService {
  private readonly s3Storage: AWS.S3;
  private readonly awsS3Bucket: string;

  constructor(
    private readonly config: ConfigService,
    @InjectModel(UploadFile)
    private uploadFileModel: typeof UploadFile,
    @InjectModel(Child)
    private childModel: typeof Child,
  ) {
    this.s3Storage = new AWS.S3({
      accessKeyId: config.get<string>('AWS_S3_ACCESS_KEY'),
      secretAccessKey: config.get<string>('AWS_S3_SECRET_ACCESS_KEY'),
    });

    this.awsS3Bucket = config.get<string>('AWS_S3_BUCKET')!;
  }

  async uploadFile(file: Express.Multer.File, userId: string): Promise<string> {
    const hash = uuidv4();
    const hashedFilename = `${hash}.${file.mimetype.split('/')[1]}`;
    await this.s3Storage
      .upload({
        Bucket: this.awsS3Bucket,
        Key: `childs/${userId}/${hashedFilename}`,
        Body: file.buffer,
        ContentType: file.mimetype,
        ContentDisposition: 'inline',
      })
      .promise();

    const child = await this.childModel.findOne({
      where: { userId: userId },
    });

    await this.uploadFileModel.create({
      uploaderId: child.uuid,
      fileUrl: `${this.config.get<string>('AWS_S3_CLOUDFRONT_URL')}/childs/${userId}/${hashedFilename}`,
      fileName: file.originalname,
    });

    return `${this.config.get<string>('AWS_S3_CLOUDFRONT_URL')}/childs/${userId}/${hashedFilename}`;
  }

  async uploadSystemFile(file: Express.Multer.File): Promise<string> {
    const hash = uuidv4();
    const filename = `${hash}.${file.mimetype.split('/')[1]}`;
    await this.s3Storage
      .upload({
        Bucket: this.awsS3Bucket,
        Key: `system/${filename}`,
        Body: file.buffer,
        ContentType: file.mimetype,
        ContentDisposition: 'inline',
      })
      .promise();
    return `${this.config.get<string>('AWS_S3_CLOUDFRONT_URL')}/system/${filename}`;
  }
}
