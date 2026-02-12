import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class StudentBasicInfo {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  _id: string;

  @ApiProperty({ example: 'John Smith' })
  name: string;

  @ApiProperty({ example: 'ADM-2024-001' })
  admission_number: string;

  @ApiProperty({ example: '6-A' })
  current_class: string;

  @ApiPropertyOptional({ example: 'A' })
  section?: string;
}

export class AttendanceRecordDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  _id: string;

  @ApiProperty({ example: '2024-01-15' })
  date: Date;

  @ApiProperty({ example: 'present' })
  status: string;

  @ApiPropertyOptional({ example: '08:30:00' })
  check_in_time?: string;

  @ApiPropertyOptional({ example: '15:30:00' })
  check_out_time?: string;

  @ApiPropertyOptional({ example: 'Sick leave' })
  reason?: string;

  @ApiPropertyOptional({ example: 'Student was feeling unwell' })
  remarks?: string;

  @ApiPropertyOptional({ example: 'Mathematics' })
  subject?: string;

  @ApiPropertyOptional({ example: '1st Period' })
  period?: string;

  @ApiProperty({ example: '2024-01-15T10:30:00Z' })
  created_at: Date;

  @ApiProperty({ example: '2024-01-15T10:30:00Z' })
  updated_at: Date;
}

export class AttendanceStatisticsDto {
  @ApiProperty({ example: 180 })
  total: number;

  @ApiProperty({ example: 165 })
  present: number;

  @ApiProperty({ example: 10 })
  absent: number;

  @ApiProperty({ example: 5 })
  leave: number;

  @ApiProperty({ example: 91.67 })
  presentPercentage: number;

  @ApiPropertyOptional({ example: 2 })
  late?: number;

  @ApiPropertyOptional({ example: 1 })
  holiday?: number;
}

export class StudentAttendanceResponseDto {
  @ApiProperty({ type: StudentBasicInfo })
  student: StudentBasicInfo;

  @ApiProperty({ type: [AttendanceRecordDto] })
  attendance: AttendanceRecordDto[];

  @ApiProperty({ type: AttendanceStatisticsDto })
  statistics: AttendanceStatisticsDto;
}

export class MarkAttendanceResponseDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'Attendance marked successfully' })
  message: string;

  @ApiProperty({
    example: ['550e8400-e29b-41d4-a716-446655440000'],
    type: [String]
  })
  marked: string[];

  @ApiProperty({ example: 1 })
  successfulUpdates: number;

  @ApiProperty({
    example: ['550e8400-e29b-41d4-a716-446655440001'],
    type: [String]
  })
  skipped: string[];
}

export class UnmarkAttendanceResponseDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'Attendance unmarked successfully' })
  message: string;

  @ApiProperty({
    example: ['550e8400-e29b-41d4-a716-446655440000'],
    type: [String]
  })
  unmarked: string[];

  @ApiProperty({ example: 1 })
  successfulUpdates: number;

  @ApiProperty({ example: 0 })
  skipped: number;
}

export class ClassAttendanceSummaryDto {
  @ApiProperty({ example: '6-A' })
  class: string;

  @ApiProperty({ example: 45 })
  total_students: number;

  @ApiProperty({ example: 42 })
  present: number;

  @ApiProperty({ example: 2 })
  absent: number;

  @ApiProperty({ example: 1 })
  leave: number;

  @ApiProperty({ example: 93.33 })
  attendance_percentage: number;

  @ApiProperty({ example: '2024-01-15' })
  date: Date;
}