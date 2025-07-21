import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsUUID,
  IsNotEmpty,
  IsBoolean,
  IsDateString,
} from 'class-validator';

export class CheckAttendanceDto {
  @ApiProperty({
    description: '아동 ID',
    example: 'byeolki-child',
  })
  @IsString()
  @IsNotEmpty()
  childId: string;

  @ApiProperty({
    description: '출석 날짜 (YYYY-MM-DD)',
    example: '2024-01-15',
  })
  @IsDateString()
  @IsNotEmpty()
  date: string;

  @ApiProperty({
    description: '출석 여부 (true: 출석, false: 결석)',
    example: true,
  })
  @IsBoolean()
  @IsNotEmpty()
  isPresent: boolean;
}

export class CheckAttendanceResponseDto {
  @ApiProperty({
    description: '출석 기록 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  attendanceId: string;

  @ApiProperty({
    description: '응답 메시지',
    example: 'Attendance checked successfully',
  })
  message: string;

  @ApiProperty({
    description: '출석 날짜',
    example: '2024-01-15',
  })
  date: Date;

  @ApiProperty({
    description: '출석 여부',
    example: true,
  })
  isPresent: boolean;
}
