import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID, IsOptional, IsNotEmpty, IsNumber } from 'class-validator';

export class ScenarioDto {
  @ApiProperty({
    description: '시나리오 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  scenarioId: string;

  @ApiProperty({
    description: '시나리오 요약',
    example: '친구가 장난감을 빌려달라고 했을 때 어떻게 대응할까요?',
  })
  summary: string;

  @ApiProperty({
    description: '음성 파일 URL',
    example: 'https://example.com/voice.mp3',
    required: false,
  })
  voiceUrl?: string;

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

export class GetScenariosResponseDto {
  @ApiProperty({
    description: '시나리오 목록',
    type: [ScenarioDto],
  })
  scenarios: ScenarioDto[];
}

export class DeleteScenarioDto {
  @ApiProperty({
    description: '아동 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  childUuid: string;

  @ApiProperty({
    description: '시나리오 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  scenarioUuid: string;
}

export class LinkVoiceUrlDto {
  @ApiProperty({
    description: '아동 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  childUuid: string;

  @ApiProperty({
    description: '시나리오 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  scenarioUuid: string;

  @ApiProperty({
    description: '음성 파일 URL',
    example: 'https://example.com/voice.mp3',
  })
  @IsString()
  voiceUrl: string;
}

export class GetVoiceUrlResponseDto {
  @ApiProperty({
    description: '음성 파일 URL',
    example: 'https://example.com/voice.mp3',
  })
  voiceUrl: string;
}

export class GetScenarioDetailResponseDto {
  @ApiProperty({
    description: '시나리오 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  scenarioId: string;

  @ApiProperty({
    description: '시나리오 요약',
    example: '친구와 놀이터에서 놀다가 갈등이 생긴 상황',
  })
  summary: string;

  @ApiProperty({
    description: '음성 URL',
    example: 'https://example.com/voice.mp3',
    required: false,
  })
  voiceUrl?: string;

  @ApiProperty({
    description: '정확도',
    example: 85.5,
    required: false,
  })
  accuracy?: number;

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

export class UpdateScenarioAccuracyDto {
  @ApiProperty({
    description: '시나리오 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  scenarioUuid: string;

  @ApiProperty({
    description: '정확도',
    example: 85.5,
  })
  @IsNumber()
  @IsNotEmpty()
  accuracy: number;
}

export class UpdateScenarioAccuracyResponseDto {
  @ApiProperty({
    description: '응답 메시지',
    example: 'Scenario accuracy updated successfully',
  })
  message: string;
}