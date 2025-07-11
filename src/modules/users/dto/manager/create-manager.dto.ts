import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateManagerDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'ID',
    example: 'irangID',
  })
  id: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Name',
    example: 'John Doe',
  })
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Role',
    example: 'parents',
  })
  role: 'parents' | 'doctor';

  @IsString()
  @IsOptional()
  @ApiProperty({
    description: 'Phone',
    example: '01012345678',
  })
  phone: string;
}
