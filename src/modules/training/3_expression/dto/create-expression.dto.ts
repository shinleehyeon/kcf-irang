import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID, IsNotEmpty } from 'class-validator';

export class CreateExpressionDto {
  @ApiProperty({
    description: '아동 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  childId: string;

  @ApiProperty({
    description: '표현 감정',
    example: 'happy',
    enum: ['happy', 'sad', 'angry', 'surprised', 'disgusted', 'fearful', 'neutral'],
  })
  @IsString()
  @IsNotEmpty()
  targetSentiment: string;
}

export class CreateExpressionResponseDto {
  @ApiProperty({
    description: '표현 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  expressionId: string;

  @ApiProperty({
    description: '응답 메시지',
    example: 'Expression created successfully',
  })
  message: string;
}
