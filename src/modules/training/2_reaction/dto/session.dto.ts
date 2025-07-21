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

export class StartReactionSessionDto {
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

export class EndReactionSessionDto {
  @ApiProperty({
    required: true,
    description: '아동 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  childUuid: string;

  @ApiProperty({
    required: true,
    description: '세션 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsNotEmpty()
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

export class PutReactionSessionDataDto {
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
    description: '총 점수',
    example: 85,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  totalScore?: number;

  @ApiProperty({
    description: '총 문제 수',
    example: 10,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  totalQuestions?: number;

  @ApiProperty({
    description: '아동 발화 길이 최소값',
    example: 5,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  childTalkLengthMin?: number;

  @ApiProperty({
    description: '아동 발화 길이 최대값',
    example: 15,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  childTalkLengthMax?: number;

  @ApiProperty({
    description: '아동 발화 길이 평균값',
    example: 10,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  childTalkLengthMean?: number;

  @ApiProperty({
    description: '아동 발화 길이 중간값',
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

export class GetReactionSessionDetailResponseDto {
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
    description: '총 점수',
    example: 85,
  })
  totalScore: number;

  @ApiProperty({
    description: '총 문제 수',
    example: 10,
  })
  totalQuestions: number;

  @ApiProperty({
    description: '아동 발화 길이 최소값',
    example: 5,
    required: false,
  })
  childTalkLengthMin?: number;

  @ApiProperty({
    description: '아동 발화 길이 최대값',
    example: 15,
    required: false,
  })
  childTalkLengthMax?: number;

  @ApiProperty({
    description: '아동 발화 길이 평균값',
    example: 10,
    required: false,
  })
  childTalkLengthMean?: number;

  @ApiProperty({
    description: '아동 발화 길이 중간값',
    example: 9,
    required: false,
  })
  childTalkLengthMedian?: number;

  @ApiProperty({
    description: '평균 정확도',
    example: 85.5,
    required: false,
  })
  averageAccuracy?: number;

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
    description: '시나리오 목록',
    type: [Object],
  })
  scenarios: Array<{
    scenarioId: string;
    summary: string;
    voiceUrl?: string;
    accuracy?: number;
    createdAt: Date;
  }>;
}
