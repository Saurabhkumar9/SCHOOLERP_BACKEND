import {
  Controller,
  Post,
  Get,
  Body,
  Query,
  Param,
  UseGuards,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiBearerAuth,
  ApiBody,
  ApiParam,
} from '@nestjs/swagger';
import { AttendanceService } from './attendance.service';
import {
  MarkAttendanceDto,
  UnmarkAttendanceDto,
  GetStudentAttendanceDto,
} from './dto/create-attendance.dto';
import {
  MarkAttendanceResponseDto,
  UnmarkAttendanceResponseDto,
  StudentAttendanceResponseDto,
  ClassAttendanceSummaryDto,
} from './dto/attendance-response.dto';

@ApiTags('attendance')
@ApiBearerAuth()
@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post('mark')
  @ApiOperation({
    summary: 'Mark attendance for students',
    description: 'Marks attendance for multiple students (same logic as MongoDB version)'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Attendance marked successfully',
    type: MarkAttendanceResponseDto
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data'
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Students not found'
  })
  @ApiBody({ type: MarkAttendanceDto })
  @HttpCode(HttpStatus.OK)
  async markAttendance(@Body() markAttendanceDto: MarkAttendanceDto) {
    return this.attendanceService.markAttendance(markAttendanceDto);
  }

  @Post('unmark')
  @ApiOperation({
    summary: 'Unmark attendance for students',
    description: 'Removes attendance records for multiple students (same logic as MongoDB version)'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Attendance unmarked successfully',
    type: UnmarkAttendanceResponseDto
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data'
  })
  @ApiBody({ type: UnmarkAttendanceDto })
  @HttpCode(HttpStatus.OK)
  async unmarkAttendance(@Body() unmarkAttendanceDto: UnmarkAttendanceDto) {
    return this.attendanceService.unmarkAttendance(unmarkAttendanceDto);
  }

  @Post('student')
  @ApiOperation({
    summary: 'Get student attendance',
    description: 'Retrieves attendance records and statistics for a specific student (same logic as MongoDB version)'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Student attendance retrieved successfully',
    type: StudentAttendanceResponseDto
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data'
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Student not found'
  })
  @ApiBody({ type: GetStudentAttendanceDto })
  @HttpCode(HttpStatus.OK)
  async getStudentAttendance(@Body() getStudentAttendanceDto: GetStudentAttendanceDto) {
    return this.attendanceService.getStudentAttendance(getStudentAttendanceDto);
  }

  @Get('student/:studentId')
  @ApiOperation({
    summary: 'Get student attendance by ID (alternative method)',
    description: 'Retrieves attendance records for a student by ID with optional date range'
  })
  @ApiParam({
    name: 'studentId',
    description: 'Student ID',
    type: String,
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiQuery({
    name: 'start_date',
    required: false,
    description: 'Start date for filtering',
    type: String,
    format: 'date',
    example: '2024-01-01'
  })
  @ApiQuery({
    name: 'end_date',
    required: false,
    description: 'End date for filtering',
    type: String,
    format: 'date',
    example: '2024-12-31'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Student attendance retrieved successfully',
    type: StudentAttendanceResponseDto
  })
  async getStudentAttendanceById(
    @Param('studentId') studentId: string,
    @Query('start_date') startDate?: string,
    @Query('end_date') endDate?: string,
  ) {
    return this.attendanceService.getStudentAttendance({
      student_id: studentId,
      start_date: startDate ? new Date(startDate) : undefined,
      end_date: endDate ? new Date(endDate) : undefined,
    });
  }

  @Get('class/summary')
  @ApiOperation({
    summary: 'Get class attendance summary',
    description: 'Retrieves attendance summary for a specific class'
  })
  @ApiQuery({
    name: 'school_id',
    required: true,
    description: 'School ID',
    type: String,
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiQuery({
    name: 'class',
    required: true,
    description: 'Class name',
    type: String,
    example: '6-A'
  })
  @ApiQuery({
    name: 'date',
    required: false,
    description: 'Date (default: today)',
    type: String,
    format: 'date',
    example: '2024-01-15'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Class attendance summary retrieved successfully',
    type: ClassAttendanceSummaryDto
  })
  async getClassAttendanceSummary(
    @Query('school_id') schoolId: string,
    @Query('class') className: string,
    @Query('date') date?: string,
  ) {
    return this.attendanceService.getClassAttendanceSummary(
      schoolId,
      className,
      date ? new Date(date) : new Date(),
    );
  }

  @Get('date-range')
  @ApiOperation({
    summary: 'Get attendance by date range',
    description: 'Retrieves attendance records within a date range'
  })
  @ApiQuery({
    name: 'school_id',
    required: true,
    description: 'School ID',
    type: String,
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiQuery({
    name: 'start_date',
    required: true,
    description: 'Start date',
    type: String,
    format: 'date',
    example: '2024-01-01'
  })
  @ApiQuery({
    name: 'end_date',
    required: true,
    description: 'End date',
    type: String,
    format: 'date',
    example: '2024-01-31'
  })
  @ApiQuery({
    name: 'class',
    required: false,
    description: 'Filter by class',
    type: String,
    example: '6-A'
  })
  @ApiQuery({
    name: 'section',
    required: false,
    description: 'Filter by section',
    type: String,
    example: 'A'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Attendance records retrieved successfully',
    schema: {
      type: 'array',
      items: { $ref: '#/components/schemas/AttendanceRecordDto' }
    }
  })
  async getAttendanceByDateRange(
    @Query('school_id') schoolId: string,
    @Query('start_date') startDate: string,
    @Query('end_date') endDate: string,
    @Query('class') className?: string,
    @Query('section') section?: string,
  ) {
    return this.attendanceService.getAttendanceByDateRange(
      schoolId,
      new Date(startDate),
      new Date(endDate),
      className,
      section,
    );
  }

  @Get('student/:studentId/stats/:academicYear')
  @ApiOperation({
    summary: 'Get student attendance statistics',
    description: 'Retrieves attendance statistics for a student over an academic year'
  })
  @ApiParam({
    name: 'studentId',
    description: 'Student ID',
    type: String,
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiParam({
    name: 'academicYear',
    description: 'Academic year (e.g., 2024-2025)',
    type: String,
    example: '2024-2025'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Student attendance statistics retrieved successfully',
    schema: {
      properties: {
        student_id: { type: 'string', example: '550e8400-e29b-41d4-a716-446655440000' },
        academic_year: { type: 'string', example: '2024-2025' },
        total_records: { type: 'number', example: 180 },
        monthly_stats: {
          type: 'object',
          example: {
            'January': { present: 20, absent: 1, leave: 1, total: 22 },
            'February': { present: 18, absent: 2, leave: 0, total: 20 }
          }
        }
      }
    }
  })
  async getStudentAttendanceStats(
    @Param('studentId') studentId: string,
    @Param('academicYear') academicYear: string,
  ) {
    return this.attendanceService.getStudentAttendanceStats(studentId, academicYear);
  }
}