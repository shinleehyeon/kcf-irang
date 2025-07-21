import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsUUID,
  IsOptional,
  IsNotEmpty,
  IsNumber,
  IsDate,
} from 'class-validator';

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

export class GetExpressionDetailResponseDto {
  @ApiProperty({
    description: '표현 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  expressionId: string;

  @ApiProperty({
    description: '목표 감정',
    example: 'happy',
  })
  targetSentiment: string;

  @ApiProperty({
    description: '표현 정확도 점수',
    example: 85.5,
    required: false,
  })
  expressionAccuracyScore?: number;

  @ApiProperty({
    description: '소요 시간 (초)',
    example: 30,
    required: false,
  })
  timeTakenSeconds?: number;

  @ApiProperty({
    description: '아동 비디오 URL',
    example: 'https://example.com/video.mp4',
    required: false,
  })
  childVideoURL?: string;

  @ApiProperty({
    description: '정확도 점수',
    example: 85.5,
    required: false,
  })
  accuracyScore?: number;

  @ApiProperty({
    description: '응답 길이',
    example: 10.5,
    required: false,
  })
  responseLength?: number;

  @ApiProperty({
    description: '시작 시간',
    example: '2024-01-01T00:00:00.000Z',
    required: false,
  })
  startedAt?: Date;

  @ApiProperty({
    description: '완료 시간',
    example: '2024-01-01T00:00:00.000Z',
    required: false,
  })
  completedAt?: Date;

  @ApiProperty({
    description: '생성 시간',
    example: '2024-01-01T00:00:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: '업데이트 시간',
    example: '2024-01-01T00:00:00.000Z',
  })
  updatedAt: Date;

  @ApiProperty({
    description: '세션 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  sessionId: string;
}

export class UpdateExpressionDto {
  @ApiProperty({
    description: '표현 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  expressionUuid: string;

  @ApiProperty({
    description: '목표 감정',
    example: 'happy',
  })
  @IsString()
  @IsNotEmpty()
  targetSentiment: string;

  @ApiProperty({
    description: '표현 정확도 점수',
    example: 85.5,
  })
  @IsNumber()
  @IsNotEmpty()
  expressionAccuracyScore: number;

  @ApiProperty({
    description: '소요 시간 (초)',
    example: 30,
  })
  @IsNumber()
  @IsNotEmpty()
  timeTakenSeconds: number;

  @ApiProperty({
    description: '아동 비디오 URL',
    example: 'https://example.com/video.mp4',
  })
  @IsString()
  @IsNotEmpty()
  childVideoURL: string;

  @ApiProperty({
    description: '정확도 점수',
    example: 85.5,
  })
  @IsNumber()
  @IsNotEmpty()
  accuracyScore: number;

  @ApiProperty({
    description: '응답 길이',
    example: 10.5,
  })
  @IsNumber()
  @IsNotEmpty()
  responseLength: number;

  @ApiProperty({
    description: '시작 시간',
    example: '2024-01-01T00:00:00.000Z',
  })
  @IsDate()
  @IsNotEmpty()
  startedAt: Date;

  @ApiProperty({
    description: '완료 시간',
    example: '2024-01-01T00:00:00.000Z',
  })
  @IsDate()
  @IsNotEmpty()
  completedAt: Date;
}

export class UpdateExpressionResponseDto {
  @ApiProperty({
    description: '응답 메시지',
    example: 'Expression updated successfully',
  })
  message: string;
}
