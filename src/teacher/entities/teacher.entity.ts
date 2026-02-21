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
import { School } from '../../school/entity/school.entity';

@Entity('teachers')
@Index(['school_id', 'employee_id'], { unique: true })
@Index(['school_id', 'email'], { unique: true })
@Index(['school_id', 'phone'], { unique: true })
export class Teacher {
  @ApiProperty({
    description: 'Unique identifier for the teacher',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid'
  })
  @PrimaryGeneratedColumn('uuid')
  _id: string;

  @ApiProperty({
    description: 'Reference to the school this teacher belongs to',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid'
  })
  @Column({ name: 'school_id', type: 'uuid' })
  school_id: string;

  @ApiProperty({
    description: 'Employee ID/Code',
    example: 'EMP-2024-001'
  })
  @Column({ name: 'employee_id', length: 50 })
  employee_id: string;

  @ApiProperty({
    description: 'Teacher\'s full name',
    example: 'John Doe'
  })
  @Column({ length: 100 })
  name: string;

  @ApiProperty({
    description: 'Date of birth',
    example: '1990-05-20',
    format: 'date'
  })
  @Column({ type: 'date', name: 'date_of_birth' })
  date_of_birth: Date;

  @ApiProperty({
    description: 'Gender',
    example: 'male',
    enum: ['male', 'female', 'other']
  })
  @Column({ length: 10 })
  gender: string;

  @ApiProperty({
    description: 'Primary email address',
    example: 'john.doe@school.edu'
  })
  @Column({ length: 100 })
  email: string;

  @ApiProperty({
    description: 'Primary phone number',
    example: '+1234567890'
  })
  @Column({ length: 20 })
  phone: string;

  @ApiProperty({
    description: 'Date of joining',
    example: '2024-01-15',
    format: 'date'
  })
  @Column({ type: 'date', name: 'joining_date' })
  joining_date: Date;

  @ApiProperty({
    description: 'Current address',
    example: '456 School Rd, City, State - 123456',
    required: false
  })
  @Column({ name: 'current_address', type: 'text', nullable: true })
  current_address: string;

  @ApiProperty({
    description: 'Account status',
    example: 'active',
    enum: ['active', 'inactive', 'suspended', 'resigned'],
    default: 'active'
  })
  @Column({ length: 20, default: 'active' })
  status: string;

  @ApiProperty({
    description: 'Teacher creation timestamp',
    example: '2024-01-15T10:30:00Z',
    format: 'date-time'
  })
  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @ApiProperty({
    description: 'Teacher last update timestamp',
    example: '2024-01-15T10:30:00Z',
    format: 'date-time'
  })
  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;

  // Relations
  @ManyToOne(() => School, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'school_id' })
  school: School;
}