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
    example: 'Byeolki Park',
  })
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Birth',
    example: '2020-01-01',
  })
  birth: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Address',
    example: '서울 용산구 원효로97길 4',
  })
  address: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Diagnosis',
    example: 'Autism',
  })
  diagnosis: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Gender',
    example: 'male',
  })
  gender: 'male' | 'female' | 'other';
}
