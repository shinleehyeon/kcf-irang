import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID, IsNotEmpty } from 'class-validator';

export class CreateScenarioDto {
  @ApiProperty({
    description: '아동 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsUUID()
  childId: string;

  @ApiProperty({
    description: '시나리오 요약',
    example: '친구가 장난감을 빌려달라고 했을 때 어떻게 대응할까요?',
  })
  @IsString()
  @IsNotEmpty()
  summary: string;
}

export class CreateScenarioResponseDto {
  @ApiProperty({
    description: '시나리오 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  scenarioId: string;

  @ApiProperty({
    description: '응답 메시지',
    example: 'Scenario created successfully',
  })
  message: string;
}

