import { Controller, Get, Param, Post, Query, Req } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiOkResponse,
  ApiQuery,
} from '@nestjs/swagger';
import { AttendanceService } from './attendance.service';
import { CheckAttendanceResponseDto } from './dto/check-attendance.dto';
import { MonthlyAttendanceResponseDto } from './dto/monthly-attendance.dto';
import { Request } from 'express';

@ApiTags('[Training] Attendance')
@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post('check')
  @ApiOperation({ summary: '출석 체크' })
  @ApiOkResponse({ type: CheckAttendanceResponseDto })
  async checkAttendance(@Req() req: Request) {
    return this.attendanceService.checkAttendance(req.cookies.id);
  }

  @Get('monthly')
  @ApiOperation({ summary: '월별 출석 조회' })
  @ApiQuery({
    name: 'childId',
    description: '아동 ID',
    example: 'byeolki-child',
  })
  @ApiQuery({
    name: 'year',
    description: '조회할 년도',
    example: '2024',
  })
  @ApiQuery({
    name: 'month',
    description: '조회할 월 (1-12)',
    example: '1',
  })
  @ApiOkResponse({ type: MonthlyAttendanceResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async getMonthlyAttendance(
    @Query('childId') childId: string,
    @Query('year') year: string,
    @Query('month') month: string,
  ) {
    return this.attendanceService.getMonthlyAttendance({
      childId,
      year,
      month,
    });
  }

  @Get('date/:childId/:date')
  @ApiOperation({ summary: '특정 날짜 출석 조회' })
  @ApiParam({
    name: 'childId',
    description: '아동 ID',
    example: 'byeolki-child',
  })
  @ApiParam({
    name: 'date',
    description: '조회할 날짜 (YYYY-MM-DD)',
    example: '2024-01-15',
  })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  @ApiResponse({
    status: 404,
    description: '출석 기록을 찾을 수 없습니다.',
  })
  async getAttendanceByDate(
    @Param('childId') childId: string,
    @Param('date') date: string,
  ) {
    return this.attendanceService.getAttendanceByDate(childId, date);
  }

  @Get('stats/:childId')
  @ApiOperation({ summary: '출석 통계 조회' })
  @ApiParam({
    name: 'childId',
    description: '아동 ID',
    example: 'byeolki-child',
  })
  @ApiQuery({
    name: 'year',
    description: '조회할 년도',
    example: '2024',
  })
  @ApiQuery({
    name: 'month',
    description: '조회할 월 (1-12)',
    example: '1',
    required: false,
  })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async getAttendanceStats(
    @Param('childId') childId: string,
    @Query('year') year: string,
    @Query('month') month?: string,
  ) {
    return this.attendanceService.getAttendanceStats(childId, year, month);
  }
}
