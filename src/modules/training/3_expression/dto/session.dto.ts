import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsUUID,
  IsNumber,
  IsOptional,
  Min,
  Max,
  IsNotEmpty,
} from 'class-validator';

export class StartSessionDto {
  @ApiProperty({
    description: '아동 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  childUuid: string;
}

export class StartSessionResponseDto {
  @ApiProperty({
    description: '세션 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  sessionId: string;

  @ApiProperty({
    description: '응답 메시지',
    example: 'Session started successfully',
  })
  message: string;

  @ApiProperty({
    description: '세션 시작 시간',
    example: '2024-01-01T00:00:00.000Z',
  })
  startTime: Date;
}

export class EndSessionDto {
  @ApiProperty({
    description: '아동 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  childUuid: string;

  @ApiProperty({
    description: '세션 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  sessionUuid: string;
}

export class EndSessionResponseDto {
  @ApiProperty({
    description: '세션 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  sessionId: string;

  @ApiProperty({
    description: '응답 메시지',
    example: 'Session ended successfully',
  })
  message: string;

  @ApiProperty({
    description: '세션 종료 시간',
    example: '2024-01-01T00:15:00.000Z',
  })
  endTime: Date;
}

export class PutSessionDataDto {
  @ApiProperty({
    description: '아동 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  childUuid: string;

  @ApiProperty({
    description: '세션 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  sessionUuid: string;

  @ApiProperty({
    description: '총 시도 횟수',
    example: 10,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  totalScore?: number;

  @ApiProperty({
    description: '응답 길이 최소값',
    example: 5,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  childTalkLengthMin?: number;

  @ApiProperty({
    description: '응답 길이 최대값',
    example: 15,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  childTalkLengthMax?: number;

  @ApiProperty({
    description: '응답 길이 평균값',
    example: 10,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  childTalkLengthMean?: number;

  @ApiProperty({
    description: '응답 길이 중간값',
    example: 9,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  childTalkLengthMedian?: number;

  @ApiProperty({
    description: '평균 정확도',
    example: 85.5,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  averageAccuracy?: number;
}

export class PutSessionDataResponseDto {
  @ApiProperty({
    description: '세션 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  sessionId: string;

  @ApiProperty({
    description: '응답 메시지',
    example: 'Session data updated successfully',
  })
  message: string;
}

export class GetExpressionSessionDetailResponseDto {
  @ApiProperty({
    description: '세션 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  sessionId: string;

  @ApiProperty({
    description: '아동 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  childId: string;

  @ApiProperty({
    description: '총 시도 횟수',
    example: 10,
  })
  totalAttempts: number;

  @ApiProperty({
    description: '평균 정확도 점수',
    example: 85.5,
    required: false,
  })
  averageAccuracyScore?: number;

  @ApiProperty({
    description: '응답 길이 최소값',
    example: 5,
    required: false,
  })
  responseLengthMin?: number;

  @ApiProperty({
    description: '응답 길이 최대값',
    example: 15,
    required: false,
  })
  responseLengthMax?: number;

  @ApiProperty({
    description: '응답 길이 평균값',
    example: 10,
    required: false,
  })
  responseLengthMean?: number;

  @ApiProperty({
    description: '응답 길이 중간값',
    example: 9,
    required: false,
  })
  responseLengthMedian?: number;

  @ApiProperty({
    description: '시작 시간',
    example: '2024-01-01T00:00:00.000Z',
  })
  startTime: Date;

  @ApiProperty({
    description: '종료 시간',
    example: '2024-01-01T00:00:00.000Z',
    required: false,
  })
  endTime?: Date;

  @ApiProperty({
    description: '지속 시간 (초)',
    example: 1800,
    required: false,
  })
  duration?: number;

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
    description: '표현 목록',
    type: [Object],
  })
  expressions: Array<{
    expressionId: string;
    targetSentiment: string;
    expressionAccuracyScore?: number;
    timeTakenSeconds?: number;
    childVideoURL?: string;
    accuracyScore?: number;
    responseLength?: number;
    startedAt?: Date;
    completedAt?: Date;
    createdAt: Date;
  }>;
}
