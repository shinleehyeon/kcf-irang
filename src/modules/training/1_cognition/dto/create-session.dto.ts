import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID } from 'class-validator';

export class CreateSessionDto {
  @ApiProperty({
    description: '아동 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  childId: string;
}

export class SessionStartResponseDto {
  @ApiProperty({
    description: '세션 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  sessionId: string;

  @ApiProperty({
    description: '시도 ID',
    example: '123e4567-e89b-12d3-a456-426614174001',
  })
  attemptId: string;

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
