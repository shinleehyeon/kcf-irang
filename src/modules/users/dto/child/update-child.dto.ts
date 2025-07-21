import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateChildDto } from './create-child.dto';
import { IsNotEmpty, IsString } from 'class-validator';

export class UpdateChildDto extends PartialType(CreateChildDto) {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Note',
    example: 'Note',
  })
  note: string;
}
