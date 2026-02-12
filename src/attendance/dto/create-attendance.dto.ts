import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsUUID,
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  IsObject,
  IsTimeZone,
  Matches,
} from 'class-validator';

export enum AttendanceStatus {
  PRESENT = 'present',
  ABSENT = 'absent',
  LEAVE = 'leave',
  HOLIDAY = 'holiday',
  LATE = 'late'
}

export class SingleAttendanceDto {
  @ApiProperty({
    description: 'Student ID',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid'
  })
  @IsUUID()
  student_id: string;

  @ApiPropertyOptional({
    description: 'Attendance status',
    example: 'present',
    enum: AttendanceStatus,
    default: AttendanceStatus.PRESENT
  })
  @IsOptional()
  @IsEnum(AttendanceStatus)
  status?: AttendanceStatus;

  @ApiPropertyOptional({
    description: 'Check-in time (HH:MM:SS)',
    example: '08:30:00',
    pattern: '^([0-1]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$'
  })
  @IsOptional()
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/, {
    message: 'check_in_time must be in format HH:MM:SS'
  })
  check_in_time?: string;

  @ApiPropertyOptional({
    description: 'Check-out time (HH:MM:SS)',
    example: '15:30:00',
    pattern: '^([0-1]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$'
  })
  @IsOptional()
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/, {
    message: 'check_out_time must be in format HH:MM:SS'
  })
  check_out_time?: string;

  @ApiPropertyOptional({
    description: 'Reason for absence/leave',
    example: 'Sick leave',
    maxLength: 500
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;

  @ApiPropertyOptional({
    description: 'Remarks or notes',
    example: 'Student was feeling unwell',
    maxLength: 500
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  remarks?: string;

  @ApiPropertyOptional({
    description: 'Class/Subject',
    example: 'Mathematics',
    maxLength: 100
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  subject?: string;

  @ApiPropertyOptional({
    description: 'Period/Slot',
    example: '1st Period',
    maxLength: 50
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  period?: string;
}

export class MarkAttendanceDto {
  @ApiProperty({
    description: 'Array of student IDs to mark attendance for',
    example: [
      '550e8400-e29b-41d4-a716-446655440000',
      '550e8400-e29b-41d4-a716-446655440001'
    ],
    type: [String]
  })
  @IsArray()
  @IsUUID('4', { each: true })
  student_ids: string[];

  @ApiPropertyOptional({
    description: 'Attendance date',
    example: '2024-01-15',
    format: 'date',
    default: 'current date'
  })
  @IsOptional()
  @IsDateString()
  date?: Date;

  @ApiPropertyOptional({
    description: 'Default attendance status for all students',
    example: 'present',
    enum: AttendanceStatus,
    default: AttendanceStatus.PRESENT
  })
  @IsOptional()
  @IsEnum(AttendanceStatus)
  default_status?: AttendanceStatus;

  @ApiPropertyOptional({
    description: 'Marked by (teacher/staff ID)',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid'
  })
  @IsOptional()
  @IsUUID()
  marked_by?: string;

  @ApiPropertyOptional({
    description: 'Individual attendance settings for specific students',
    type: [SingleAttendanceDto]
  })
  @IsOptional()
  @IsArray()
  individual_settings?: SingleAttendanceDto[];
}

export class UnmarkAttendanceDto {
  @ApiProperty({
    description: 'Array of student IDs to unmark attendance for',
    example: [
      '550e8400-e29b-41d4-a716-446655440000',
      '550e8400-e29b-41d4-a716-446655440001'
    ],
    type: [String]
  })
  @IsArray()
  @IsUUID('4', { each: true })
  student_ids: string[];

  @ApiPropertyOptional({
    description: 'Attendance date',
    example: '2024-01-15',
    format: 'date',
    default: 'current date'
  })
  @IsOptional()
  @IsDateString()
  date?: Date;
}

export class GetStudentAttendanceDto {
  @ApiProperty({
    description: 'Student ID',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid'
  })
  @IsUUID()
  student_id: string;

  @ApiPropertyOptional({
    description: 'Start date for filtering',
    example: '2024-01-01',
    format: 'date'
  })
  @IsOptional()
  @IsDateString()
  start_date?: Date;

  @ApiPropertyOptional({
    description: 'End date for filtering',
    example: '2024-12-31',
    format: 'date'
  })
  @IsOptional()
  @IsDateString()
  end_date?: Date;
}