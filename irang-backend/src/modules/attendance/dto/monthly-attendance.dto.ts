import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID, IsNotEmpty } from 'class-validator';

export class GetMonthlyAttendanceDto {
  @ApiProperty({
    description: '아동 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  childId: string;

  @ApiProperty({
    description: '조회할 년도',
    example: '2024',
  })
  @IsString()
  @IsNotEmpty()
  year: string;

  @ApiProperty({
    description: '조회할 월 (1-12)',
    example: '1',
  })
  @IsString()
  @IsNotEmpty()
  month: string;
}

export class MonthlyAttendanceResponseDto {
  @ApiProperty({
    description: '아동 이름',
    example: '박해영',
  })
  childName: string;

  @ApiProperty({
    description: '조회 년도',
    example: '2024',
  })
  year: string;

  @ApiProperty({
    description: '조회 월',
    example: '1',
  })
  month: string;

  @ApiProperty({
    description: '총 출석일수',
    example: 22,
  })
  totalDays: number;

  @ApiProperty({
    description: '출석한 날짜 목록',
    example: ['2024-01-01', '2024-01-02', '2024-01-03'],
  })
  presentDates: string[];

  @ApiProperty({
    description: '결석한 날짜 목록',
    example: ['2024-01-04'],
  })
  absentDates: string[];

  @ApiProperty({
    description: '출석률 (%)',
    example: 95.5,
  })
  attendanceRate: number;

  @ApiProperty({
    description: '상세 출석 기록',
    type: [Object],
  })
  attendanceRecords: Array<{
    date: string;
    isPresent: boolean;
  }>;
}
