import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
  Inject,
  forwardRef,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, In, MoreThanOrEqual, LessThanOrEqual, And } from 'typeorm';
import { Attendance, AttendanceStatus } from './entities/attendance.entity';
import { Student } from '../student/entities/student.entity';
import {
  MarkAttendanceDto,
  UnmarkAttendanceDto,
  GetStudentAttendanceDto,
  SingleAttendanceDto,
} from './dto/create-attendance.dto';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private attendanceRepository: Repository<Attendance>,
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
  ) {}

  /**
   * Mark attendance for multiple students (same logic as MongoDB version)
   */
  async markAttendance(markAttendanceDto: MarkAttendanceDto) {
    const {
      student_ids,
      date = new Date(),
      default_status = AttendanceStatus.PRESENT,
      marked_by,
      individual_settings = []
    } = markAttendanceDto;

    // Validate input
    if (!student_ids || !Array.isArray(student_ids) || student_ids.length === 0) {
      throw new BadRequestException('student_ids must be a non-empty array');
    }

    // Get date range for today (start of day to end of day)
    const attendanceDate = new Date(date);
    const dateStart = new Date(attendanceDate);
    dateStart.setHours(0, 0, 0, 0);
    const dateEnd = new Date(attendanceDate);
    dateEnd.setHours(23, 59, 59, 999);

    // Create a map of individual settings for quick lookup
    const individualSettingsMap = new Map(
      individual_settings.map(setting => [setting.student_id, setting])
    );

    // Find students who already have attendance marked for the given date
    const alreadyMarkedRecords = await this.attendanceRepository.find({
      where: {
        student_id: In(student_ids),
        date: Between(dateStart, dateEnd),
      },
      select: ['student_id'],
    });

    const alreadyMarkedIds = alreadyMarkedRecords.map(record => record.student_id);
    const toMarkIds = student_ids.filter(id => !alreadyMarkedIds.includes(id));

    if (toMarkIds.length === 0) {
      return {
        success: true,
        message: 'All students already marked for today',
        marked: [],
        successfulUpdates: 0,
        skipped: alreadyMarkedIds,
      };
    }

    // Verify all students exist
    const existingStudents = await this.studentRepository.find({
      where: { _id: In(toMarkIds) },
      select: ['_id'],
    });

    const existingStudentIds = existingStudents.map(s => s._id);
    const nonExistentIds = toMarkIds.filter(id => !existingStudentIds.includes(id));

    if (nonExistentIds.length > 0) {
      throw new NotFoundException(`Students not found: ${nonExistentIds.join(', ')}`);
    }

    // Prepare attendance records for insertion
    const attendanceRecords = toMarkIds.map(studentId => {
      const individualSetting = individualSettingsMap.get(studentId);
      
      const attendance = new Attendance();
      attendance.student_id = studentId;
      attendance.date = attendanceDate;
      attendance.status = individualSetting?.status || default_status;
      if (individualSetting?.check_in_time) attendance.check_in_time = individualSetting.check_in_time;
      if (individualSetting?.check_out_time) attendance.check_out_time = individualSetting.check_out_time;
      if (individualSetting?.reason) attendance.reason = individualSetting.reason;
      if (individualSetting?.remarks) attendance.remarks = individualSetting.remarks;
      if (individualSetting?.subject) attendance.subject = individualSetting.subject;
      if (individualSetting?.period) attendance.period = individualSetting.period;
      if (marked_by) attendance.marked_by = marked_by;
      
      return attendance;
    });

    // Bulk insert attendance records
    const savedRecords = await this.attendanceRepository
      .createQueryBuilder()
      .insert()
      .into(Attendance)
      .values(attendanceRecords)
      .returning('student_id')
      .execute();

    const successfulUpdates = savedRecords.raw.length;

    return {
      success: true,
      message: 'Attendance marked successfully',
      marked: toMarkIds,
      successfulUpdates,
      skipped: alreadyMarkedIds,
    };
  }

  /**
   * Unmark attendance for multiple students (same logic as MongoDB version)
   */
  async unmarkAttendance(unmarkAttendanceDto: UnmarkAttendanceDto) {
    const { student_ids, date = new Date() } = unmarkAttendanceDto;

    // Validate input
    if (!student_ids || !Array.isArray(student_ids) || student_ids.length === 0) {
      throw new BadRequestException('student_ids must be a non-empty array');
    }

    // Get date range for today
    const attendanceDate = new Date(date);
    const dateStart = new Date(attendanceDate);
    dateStart.setHours(0, 0, 0, 0);
    const dateEnd = new Date(attendanceDate);
    dateEnd.setHours(23, 59, 59, 999);

    // Find students who have attendance marked for the given date
    const markedRecords = await this.attendanceRepository.find({
      where: {
        student_id: In(student_ids),
        date: Between(dateStart, dateEnd),
      },
      select: ['student_id'],
    });

    const markedIds = markedRecords.map(record => record.student_id);
    const notMarkedIds = student_ids.filter(id => !markedIds.includes(id));

    if (markedIds.length === 0) {
      return {
        success: true,
        message: 'No student has attendance for the specified date',
        unmarked: [],
        successfulUpdates: 0,
        skipped: notMarkedIds.length,
      };
    }

    // Delete attendance records for the date
    const deleteResult = await this.attendanceRepository.delete({
      student_id: In(markedIds),
      date: Between(dateStart, dateEnd),
    });

    return {
      success: true,
      message: 'Attendance unmarked successfully',
      unmarked: markedIds,
      successfulUpdates: deleteResult.affected || 0,
      skipped: notMarkedIds.length,
    };
  }

  /**
   * Get student attendance with statistics (same logic as MongoDB version)
   */
  async getStudentAttendance(getStudentAttendanceDto: GetStudentAttendanceDto) {
    const { student_id, start_date, end_date } = getStudentAttendanceDto;

    // Validate input
    if (!student_id) {
      throw new BadRequestException('student_id is required');
    }

    // Find student
    const student = await this.studentRepository.findOne({
      where: { _id: student_id },
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    // Build date filter
    let dateFilter: any = {};
    if (start_date && end_date) {
      const start = new Date(start_date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(end_date);
      end.setHours(23, 59, 59, 999);
      dateFilter = Between(start, end);
    }

    // Get attendance records
    const attendanceRecords = await this.attendanceRepository.find({
      where: {
        student_id,
        ...(dateFilter && { date: dateFilter }),
      },
      order: {
        date: 'DESC',
      },
    });

    // Calculate attendance statistics
    const total = attendanceRecords.length;
    const present = attendanceRecords.filter(a => a.status === AttendanceStatus.PRESENT).length;
    const absent = attendanceRecords.filter(a => a.status === AttendanceStatus.ABSENT).length;
    const leave = attendanceRecords.filter(a => a.status === AttendanceStatus.LEAVE).length;
    const late = attendanceRecords.filter(a => a.status === AttendanceStatus.LATE).length;
    const holiday = attendanceRecords.filter(a => a.status === AttendanceStatus.HOLIDAY).length;

    const presentPercentage = total > 0 
      ? Number(((present / total) * 100).toFixed(2))
      : 0;

    const statistics = {
      total,
      present,
      absent,
      leave,
      late,
      holiday,
      presentPercentage,
    };

    // Transform student data
    const studentInfo = {
      _id: student._id,
      name: student.name,
      admission_number: student.admission_number,
      current_class: student.current_class,
      section: student.section,
    };

    return {
      student: studentInfo,
      attendance: attendanceRecords,
      statistics,
    };
  }

  /**
   * Get attendance by date range
   */
  async getAttendanceByDateRange(
    schoolId: string,
    startDate: Date,
    endDate: Date,
    classId?: string,
    section?: string,
  ) {
    const query = this.attendanceRepository
      .createQueryBuilder('attendance')
      .leftJoinAndSelect('attendance.student', 'student')
      .where('student.school_id = :schoolId', { schoolId })
      .andWhere('attendance.date BETWEEN :startDate AND :endDate', { 
        startDate, 
        endDate 
      });

    if (classId) {
      query.andWhere('student.current_class = :classId', { classId });
    }

    if (section) {
      query.andWhere('student.section = :section', { section });
    }

    return query.orderBy('attendance.date', 'DESC').getMany();
  }

  /**
   * Get today's attendance summary for a class
   */
  async getClassAttendanceSummary(schoolId: string, className: string, date: Date = new Date()) {
    const dateStart = new Date(date);
    dateStart.setHours(0, 0, 0, 0);
    const dateEnd = new Date(date);
    dateEnd.setHours(23, 59, 59, 999);

    // Get total students in class
    const totalStudents = await this.studentRepository.count({
      where: {
        school_id: schoolId,
        current_class: className,
        status: 'active',
        is_alumni: false,
      },
    });

    // Get today's attendance for the class
    const attendanceRecords = await this.attendanceRepository
      .createQueryBuilder('attendance')
      .leftJoin('attendance.student', 'student')
      .where('student.school_id = :schoolId', { schoolId })
      .andWhere('student.current_class = :className', { className })
      .andWhere('attendance.date BETWEEN :dateStart AND :dateEnd', { dateStart, dateEnd })
      .getMany();

    const present = attendanceRecords.filter(a => a.status === AttendanceStatus.PRESENT).length;
    const absent = attendanceRecords.filter(a => a.status === AttendanceStatus.ABSENT).length;
    const leave = attendanceRecords.filter(a => a.status === AttendanceStatus.LEAVE).length;
    const late = attendanceRecords.filter(a => a.status === AttendanceStatus.LATE).length;

    const attendance_percentage = totalStudents > 0
      ? Number(((present / totalStudents) * 100).toFixed(2))
      : 0;

    return {
      class: className,
      total_students: totalStudents,
      present,
      absent,
      leave,
      late,
      marked: attendanceRecords.length,
      attendance_percentage,
      date: dateStart,
    };
  }

  /**
   * Get attendance statistics for a student over a period
   */
  async getStudentAttendanceStats(studentId: string, academicYear: string) {
    const [yearStart, yearEnd] = academicYear.split('-').map(y => parseInt(y));
    const startDate = new Date(yearStart, 3, 1); // April 1st
    const endDate = new Date(yearEnd, 2, 31); // March 31st next year

    const records = await this.attendanceRepository.find({
      where: {
        student_id: studentId,
        date: Between(startDate, endDate),
      },
      order: {
        date: 'ASC',
      },
    });

    // Group by month
    const monthlyStats = records.reduce((acc, record) => {
      const month = record.date.toLocaleString('default', { month: 'long' });
      if (!acc[month]) {
        acc[month] = { present: 0, absent: 0, leave: 0, total: 0 };
      }
      
      acc[month].total++;
      if (record.status === AttendanceStatus.PRESENT) acc[month].present++;
      else if (record.status === AttendanceStatus.ABSENT) acc[month].absent++;
      else if (record.status === AttendanceStatus.LEAVE) acc[month].leave++;
      
      return acc;
    }, {});

    return {
      student_id: studentId,
      academic_year: academicYear,
      total_records: records.length,
      monthly_stats: monthlyStats,
    };
  }
}