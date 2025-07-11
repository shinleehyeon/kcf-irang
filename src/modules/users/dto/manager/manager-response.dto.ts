import { ApiProperty } from '@nestjs/swagger';

export class ManagerResponseDto {
  @ApiProperty({
    description: 'UUID',
    example: '1',
  })
  uuid: string;

  @ApiProperty({
    description: 'ID',
    example: '1',
  })
  id: string;

  @ApiProperty({
    description: 'Name',
    example: 'John Doe',
  })
  name: string;

  @ApiProperty({
    description: 'Role',
    example: 'parents',
  })
  role: 'parents' | 'doctor';

  @ApiProperty({
    description: 'Phone',
    example: '01012345678',
    nullable: true,
  })
  phone: string | null;

  @ApiProperty({
    description: 'Created At',
    example: '2020-01-01',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Updated At',
    example: '2020-01-01',
  })
  updatedAt: Date;
}

export class PaginatedManagerResponseDto {
  @ApiProperty({
    description: 'Managers',
    type: [ManagerResponseDto],
  })
  items: ManagerResponseDto[];

  @ApiProperty({
    description: 'Total count',
    example: 100,
  })
  totalCount: number;

  @ApiProperty({
    description: 'Current page',
    example: 1,
  })
  currentPage: number;

  @ApiProperty({
    description: 'Total pages',
    example: 10,
  })
  totalPages: number;
}
