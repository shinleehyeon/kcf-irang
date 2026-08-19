import { ApiProperty } from '@nestjs/swagger';
import { Express } from 'express';

export class StorageObject {
  @ApiProperty({ type: 'string', format: 'binary' })
  file!: Express.Multer.File;
}

export class StorageObjectFile {
  @ApiProperty({ type: 'string', format: 'binary' })
  file!: Express.Multer.File;
}

export interface FileRequest {
  mimetype: string;
  buffer: Buffer;
}

export interface FileResponse {
  url: string;
}
