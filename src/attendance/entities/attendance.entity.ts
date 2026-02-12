import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Student } from '../../student/entities/student.entity';

export enum AttendanceStatus {
  PRESENT = 'present',
  ABSENT = 'absent',
  LEAVE = 'leave',
  HOLIDAY = 'holiday',
  LATE = 'late'
}

@Entity('attendances')
@Index(['student_id', 'date'], { unique: true })
@Index(['date', 'status'])
@Index(['student_id', 'date', 'status'])
export class Attendance {
  @ApiProperty({
    description: 'Unique identifier for attendance record',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid'
  })
  @PrimaryGeneratedColumn('uuid')
  _id: string;

  @ApiProperty({
    description: 'Reference to the student',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid'
  })
  @Column({ name: 'student_id', type: 'uuid' })
  @Index()
  student_id: string;

  @ApiProperty({
    description: 'Attendance date',
    example: '2024-01-15',
    format: 'date'
  })
  @Column({ type: 'date' })
  @Index()
  date: Date;

  @ApiProperty({
    description: 'Attendance status',
    example: 'present',
    enum: AttendanceStatus
  })
  @Column({ type: 'varchar', length: 20 })
  status: AttendanceStatus;

  @ApiProperty({
    description: 'Check-in time',
    example: '08:30:00',
    required: false
  })
  @Column({ name: 'check_in_time', type: 'time', nullable: true })
  check_in_time: string;

  @ApiProperty({
    description: 'Check-out time',
    example: '15:30:00',
    required: false
  })
  @Column({ name: 'check_out_time', type: 'time', nullable: true })
  check_out_time: string;

  @ApiProperty({
    description: 'Reason for absence/leave',
    example: 'Sick leave',
    required: false
  })
  @Column({ type: 'text', nullable: true })
  reason: string;

  @ApiProperty({
    description: 'Remarks or notes',
    example: 'Student was feeling unwell',
    required: false
  })
  @Column({ type: 'text', nullable: true })
  remarks: string;

  @ApiProperty({
    description: 'Marked by (teacher/staff ID)',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid',
    required: false
  })
  @Column({ name: 'marked_by', type: 'uuid', nullable: true })
  marked_by: string;

  @ApiProperty({
    description: 'Class/Subject',
    example: 'Mathematics',
    required: false
  })
  @Column({ length: 100, nullable: true })
  subject: string;

  @ApiProperty({
    description: 'Period/Slot',
    example: '1st Period',
    required: false
  })
  @Column({ length: 50, nullable: true })
  period: string;

  @ApiProperty({
    description: 'Additional metadata',
    example: { late_minutes: 15, parent_notified: true },
    // type: 'object'
  })
  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @ApiProperty({
    description: 'Attendance record creation timestamp',
    example: '2024-01-15T10:30:00Z',
    format: 'date-time'
  })
  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @ApiProperty({
    description: 'Attendance record last update timestamp',
    example: '2024-01-15T10:30:00Z',
    format: 'date-time'
  })
  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;

  // Relations
  @ManyToOne(() => Student, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'student_id' })
  student: Student;
}