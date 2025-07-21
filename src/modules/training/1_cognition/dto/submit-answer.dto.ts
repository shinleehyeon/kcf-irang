import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, Min, Max, IsString, IsUUID } from 'class-validator';

export class SubmitAnswerDto {
  @ApiProperty({
    description: '퀴즈 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  quizId: string;

  @ApiProperty({
    description: '아동 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  childId: string;

  @ApiProperty({
    description: '선택한 옵션의 인덱스',
    example: 2,
    minimum: 0,
    maximum: 3,
  })
  @IsNumber()
  @Min(0)
  @Max(3)
  selectedIndex: number;
}

export class SubmitAnswerResponseDto {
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
    description: '세션 종료 여부',
    example: false,
  })
  ended: boolean;
}
