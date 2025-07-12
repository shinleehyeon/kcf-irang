import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as AWS from 'aws-sdk';
import { FileRequest } from './dto/upload.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class UploadService {
  private readonly s3Storage: AWS.S3;
  private readonly awsS3Bucket: string;

  constructor(private readonly config: ConfigService) {
    this.s3Storage = new AWS.S3({
      accessKeyId: config.get<string>('AWS_S3_ACCESS_KEY'),
      secretAccessKey: config.get<string>('AWS_S3_SECRET_ACCESS_KEY'),
    });

    this.awsS3Bucket = config.get<string>('AWS_S3_BUCKET')!;
  }

  async uploadFile({ buffer, mimetype }: FileRequest): Promise<string> {
    const hash = uuidv4();
    const filename = `${hash}.${mimetype.split('/')[1]}`;
    await this.s3Storage
      .upload({
        Bucket: this.awsS3Bucket,
        Key: filename,
        Body: buffer,
        ContentType: mimetype,
        ContentDisposition: 'inline',
      })
      .promise();
    return `${this.config.get<string>('AWS_S3_CLOUDFRONT_URL')}/${filename}`;
  }
}
