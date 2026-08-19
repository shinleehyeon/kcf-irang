import { ApiProperty } from '@nestjs/swagger';

export class DeleteScenarioResponseDto {
  @ApiProperty({
    description: '응답 메시지',
    example: 'Scenario deleted successfully',
  })
  message: string;
}

export class LinkVoiceUrlResponseDto {
  @ApiProperty({
    description: '응답 메시지',
    example: 'Voice URL linked successfully',
  })
  message: string;
}
