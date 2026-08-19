import { ApiProperty } from '@nestjs/swagger';
import { ManagerResponseDto } from '../manager/manager-response.dto';

export class ChildResponseDto {
  @ApiProperty({
    description: 'UUID',
    example: '1',
  })
  uuid: string;

  @ApiProperty({
    description: 'Parent ID',
    example: '1',
  })
  parentId: string;

  @ApiProperty({
    description: 'Parent',
    type: ManagerResponseDto,
  })
  parent: ManagerResponseDto;

  @ApiProperty({
    description: 'User ID',
    example: '1',
  })
  userId: string;

  @ApiProperty({
    description: 'Name',
    example: 'John Doe',
  })
  name: string;

  @ApiProperty({
    description: 'Birth',
    example: '2020-01-01',
  })
  birth: Date;

  @ApiProperty({
    description: 'Gender',
    example: 'male',
  })
  gender: 'male' | 'female' | 'other';

  @ApiProperty({
    description: 'Train Status',
    example: 'active',
  })
  trainStatus: 'active' | 'paused' | 'ended';

  @ApiProperty({
    description: 'Current Training Stage',
    example: '1',
  })
  currentTrainingStage: '1' | '2' | '3' | 'autonomy';

  @ApiProperty({
    description: 'Last Training Time',
    example: '2020-01-01',
    nullable: true,
  })
  lastTrainingTime: Date | null;

  @ApiProperty({
    description: 'Training Start Date',
    example: '2020-01-01',
  })
  trainingStartDate: Date;

  @ApiProperty({
    description: 'Training Stop Date',
    example: '2020-01-01',
    nullable: true,
  })
  trainingStopDate: Date | null;

  @ApiProperty({
    description: 'Training End Date',
    example: '2020-01-01',
    nullable: true,
  })
  trainingEndDate: Date | null;

  @ApiProperty({
    description: 'Note',
    example: 'Note',
    nullable: true,
  })
  note: string | null;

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

export class PaginatedChildResponseDto {
  @ApiProperty({
    description: '아동 목록',
    type: [ChildResponseDto],
  })
  items: ChildResponseDto[];

  @ApiProperty({
    description: '전체 아동 수',
    example: 100,
  })
  totalCount: number;

  @ApiProperty({
    description: '현재 페이지 번호',
    example: 1,
  })
  currentPage: number;

  @ApiProperty({
    description: '전체 페이지 수',
    example: 10,
  })
  totalPages: number;
}
