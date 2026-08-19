import { ApiProperty } from '@nestjs/swagger';

export class DeleteExpressionResponseDto {
  @ApiProperty({
    description: '응답 메시지',
    example: 'Expression deleted successfully',
  })
  message: string;
}

export class LinkVideoUrlResponseDto {
  @ApiProperty({
    description: '응답 메시지',
    example: 'Video URL linked successfully',
  })
  message: string;
}
