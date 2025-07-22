import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID } from 'class-validator';

export class GetResultRequestDto {
  @ApiProperty({
    description: '아동 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  childUuid: string;

  @ApiProperty({
    description: '시도 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  attemptUuid: string;
}

export class GetResultDto {
  @ApiProperty({
    description: '아동 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  childId: string;
}

export class QuizResultDto {
  @ApiProperty({
    description: '퀴즈 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  quizId: string;

  @ApiProperty({
    description: '정답 여부',
    example: true,
  })
  isCorrect: boolean;

  @ApiProperty({
    description: '선택한 옵션',
    example: 'happy',
  })
  selectedOption: string;

  @ApiProperty({
    description: '정답 옵션',
    example: 'sad',
  })
  correctOption: string;

  @ApiProperty({
    description: '답변 소요 시간 (초)',
    example: 5,
  })
  timeTakenSeconds: number;

  @ApiProperty({
    description: '답변 시간',
    example: '2024-01-01T00:00:00.000Z',
  })
  answeredAt: Date;

  @ApiProperty({
    description: '이미지 URL',
    example: 'https://example.com/image.jpg',
  })
  imageUrl: string;
}

export class SessionResultResponseDto {
  @ApiProperty({
    description: '세션 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  sessionId: string;

  @ApiProperty({
    description: '총 문제 수',
    example: 15,
  })
  totalQuestions: number;

  @ApiProperty({
    description: '정답 수',
    example: 10,
  })
  correctAnswers: number;

  @ApiProperty({
    description: '정확도 (%)',
    example: 67,
  })
  accuracy: number;

  @ApiProperty({
    description: '평균 응답 시간 (초)',
    example: 8,
  })
  averageTimeSeconds: number;

  @ApiProperty({
    description: '세션 시작 시간',
    example: '2024-01-01T00:00:00.000Z',
  })
  startTime: Date;

  @ApiProperty({
    description: '세션 종료 시간',
    example: '2024-01-01T00:15:00.000Z',
  })
  endTime: Date;

  @ApiProperty({
    description: '세션 총 소요 시간 (초)',
    example: 900,
  })
  duration: number;

  @ApiProperty({
    description: '퀴즈 결과 목록',
    type: [QuizResultDto],
  })
  quizzes: QuizResultDto[];
}
