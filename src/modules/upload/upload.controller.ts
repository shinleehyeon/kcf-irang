import {
  Controller,
  HttpException,
  HttpStatus,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  Req,
} from '@nestjs/common';
import { UploadService } from './upload.service';
import {
  ApiBody,
  ApiConsumes,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { UploadResponseDto } from './dto/upload-response.dto';
import { ChildGuard } from 'src/modules/auth/guards/child.guard';
import { Request } from 'express';

@ApiTags('[Training] Upload')
@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('/file')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
          description: '업로드할 파일',
        },
      },
    },
  })
  @ApiResponse({ status: 201, description: '파일 업로드 성공' })
  @ApiResponse({ status: 400, description: '잘못된 파일 형식 또는 크기' })
  @UseInterceptors(FileInterceptor('file'))
  @ApiOkResponse({ type: UploadResponseDto })
  // @UseGuards(ChildGuard)
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Req() req: Request,
  ) {
    if (!file)
      throw new HttpException('File is required', HttpStatus.BAD_REQUEST);

    const url = await this.uploadService.uploadFile(file, req.cookies.id);
    return { url };
  }

  @Post('/file/system')
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: '시스템 파일 업로드' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
          description: '업로드할 파일',
        },
      },
    },
  })
  @ApiResponse({ status: 201, description: '파일 업로드 성공' })
  @ApiResponse({ status: 400, description: '잘못된 파일 형식 또는 크기' })
  @UseInterceptors(FileInterceptor('file'))
  @ApiOkResponse({ type: UploadResponseDto })
  async cognitionUploadFile(@UploadedFile() file: Express.Multer.File) {
    if (!file)
      throw new HttpException('File is required', HttpStatus.BAD_REQUEST);

    const url = await this.uploadService.uploadSystemFile(file);
    return { url };
  }
}
