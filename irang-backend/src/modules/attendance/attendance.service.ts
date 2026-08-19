import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { Attendance } from 'src/shared/entities/attendance/attendance.entity';
import { Child } from 'src/shared/entities/users/child.entity';
import { CheckAttendanceResponseDto } from './dto/check-attendance.dto';
import {
  GetMonthlyAttendanceDto,
  MonthlyAttendanceResponseDto,
} from './dto/monthly-attendance.dto';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectModel(Attendance)
    private readonly attendanceModel: typeof Attendance,
    @InjectModel(Child)
    private readonly childModel: typeof Child,
  ) {}

  async checkAttendance(childId: string): Promise<CheckAttendanceResponseDto> {
    const child = await this.findChildById(childId);

    const existingAttendance = await this.attendanceModel.findOne({
      where: {
        childId: child.uuid,
        date: new Date(),
      },
    });

    if (existingAttendance) {
      throw new BadRequestException(
        'Attendance record already exists for this date',
      );
    }

    const attendance = await this.attendanceModel.create({
      childId: child.uuid,
      date: new Date(),
      isPresent: true,
    });

    return {
      attendanceId: attendance.uuid,
      message: 'Attendance checked successfully',
      date: attendance.date,
      isPresent: attendance.isPresent,
    };
  }

  async getMonthlyAttendance(getMonthlyAttendanceDto: GetMonthlyAttendanceDto) {
    const { childId, year, month } = getMonthlyAttendanceDto;

    const child = await this.findChildById(childId);

    const startDate = new Date(parseInt(year), parseInt(month) - 1, 1);
    const endDate = new Date(parseInt(year), parseInt(month), 0);

    const attendanceRecords = await this.attendanceModel.findAll({
      where: {
        childId: child.uuid,
        date: {
          [Op.between]: [startDate, endDate],
        },
      },
      order: [['date', 'ASC']],
    });

    const presentDates = attendanceRecords
      .filter((record) => record.isPresent)
      .map((record) => record.date); // YYYY-MM-DD 형식으로 변환

    const absentDates = attendanceRecords
      .filter((record) => !record.isPresent)
      .map((record) => record.date); // YYYY-MM-DD 형식으로 변환

    const totalDays = endDate.getDate();
    const attendanceRate =
      totalDays > 0 ? (presentDates.length / totalDays) * 100 : 0;

    return {
      childName: child.name,
      year,
      month,
      totalDays,
      presentDates,
      absentDates,
      attendanceRate: Math.round(attendanceRate * 100) / 100,
      attendanceRecords: attendanceRecords.map((record) => ({
        date: record.date, // YYYY-MM-DD 형식으로 변환
        isPresent: record.isPresent,
      })),
    };
  }

  async getAttendanceByDate(childId: string, date: string): Promise<any> {
    const child = await this.findChildById(childId);

    const attendance = await this.attendanceModel.findOne({
      where: {
        childId: child.uuid,
        date: new Date(date),
      },
    });

    if (!attendance) {
      throw new NotFoundException('Attendance record not found for this date');
    }

    return {
      attendanceId: attendance.uuid,
      childId: attendance.childId,
      date: attendance.date,
      isPresent: attendance.isPresent,
      createdAt: attendance.createdAt,
      updatedAt: attendance.updatedAt,
    };
  }

  async getAttendanceStats(
    childId: string,
    year: string,
    month?: string,
  ): Promise<any> {
    const child = await this.findChildById(childId);

    const startDate = month
      ? new Date(parseInt(year), parseInt(month) - 1, 1)
      : new Date(parseInt(year), 0, 1);

    const endDate = month
      ? new Date(parseInt(year), parseInt(month), 0)
      : new Date(parseInt(year), 11, 31);

    const attendanceRecords = await this.attendanceModel.findAll({
      where: {
        childId: child.uuid,
        date: {
          [Op.between]: [startDate, endDate],
        },
      },
    });

    const stats = {
      total: attendanceRecords.length,
      present: attendanceRecords.filter((r) => r.isPresent).length,
      absent: attendanceRecords.filter((r) => !r.isPresent).length,
    };

    stats['attendanceRate'] =
      stats.total > 0 ? Math.round((stats.present / stats.total) * 100) : 0;

    return stats;
  }

  private async findChildById(childId: string): Promise<Child> {
    const child = await this.childModel.findOne({
      where: { userId: childId },
    });
    if (!child) {
      throw new BadRequestException('Child not found');
    }
    return child;
  }
}
