import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID, IsOptional } from 'class-validator';

export class ExpressionDto {
  @ApiProperty({
    description: '표현 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  expressionId: string;

  @ApiProperty({
    description: '표현 감정',
    example: 'happy',
  })
  summary: string;

  @ApiProperty({
    description: '비디오 파일 URL',
    example: 'https://example.com/video.mp4',
    required: false,
  })
  videoUrl?: string;

  @ApiProperty({
    description: '정확도 점수',
    example: 85.5,
    required: false,
  })
  accuracy?: number;

  @ApiProperty({
    description: '생성 시간',
    example: '2024-01-01T00:00:00.000Z',
  })
  createdAt: Date;
}

export class GetExpressionsResponseDto {
  @ApiProperty({
    description: '표현 목록',
    type: [ExpressionDto],
  })
  expressions: ExpressionDto[];
}

export class DeleteExpressionDto {
  @ApiProperty({
    description: '아동 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  childUuid: string;

  @ApiProperty({
    description: '표현 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  expressionUuid: string;
}

export class LinkVideoUrlDto {
  @ApiProperty({
    description: '아동 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  childUuid: string;

  @ApiProperty({
    description: '표현 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  expressionUuid: string;

  @ApiProperty({
    description: '비디오 파일 URL',
    example: 'https://example.com/video.mp4',
  })
  @IsString()
  videoUrl: string;
}

export class GetVideoUrlResponseDto {
  @ApiProperty({
    description: '비디오 파일 URL',
    example: 'https://example.com/video.mp4',
  })
  videoUrl: string;
}
