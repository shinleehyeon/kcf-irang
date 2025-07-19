import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID } from 'class-validator';

export class GenerateQuizDto {
  @ApiProperty({
    description: '아동 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  childId: string;

  @ApiProperty({
    description: '시도 ID',
    example: '123e4567-e89b-12d3-a456-426614174001',
  })
  @IsString()
  @IsUUID()
  attemptId: string;
}

export class QuizResponseDto {
  @ApiProperty({
    description: '퀴즈 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  quizId: string;

  @ApiProperty({
    description: '퀴즈 이미지 URL',
    example: 'https://example.com/image.jpg',
  })
  imageUrl: string;

  @ApiProperty({
    description: '퀴즈 제목',
    example: '주어진 얼굴을 보고 감정을 맞춰보세요!',
  })
  title: string;

  @ApiProperty({
    description: '퀴즈 선택지',
    example: ['happy', 'sad', 'angry', 'surprised'],
  })
  options: string[];
}
