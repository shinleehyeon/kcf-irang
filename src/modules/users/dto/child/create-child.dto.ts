import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsString } from 'class-validator';

export class CreateChildDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'ID',
    example: 'irangID',
  })
  userId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Parent ID',
    example: 'parent1',
  })
  parentId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Name',
    example: 'John Doe',
  })
  name: string;

  @IsDateString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Birth',
    example: '2020-01-01',
  })
  birth: Date;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Gender',
    example: 'male',
  })
  gender: 'male' | 'female' | 'other';
}