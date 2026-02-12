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
    description: 'Reference to the user account (if any)',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid',
    required: false
  })
  @Column({ name: 'user_id', type: 'uuid', nullable: true })
  user_id: string | null;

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
    description: 'Professional designation',
    example: 'Senior Teacher',
    required: false
  })
  @Column({ length: 100, nullable: true })
  designation: string;

  @ApiProperty({
    description: 'Department',
    example: 'Mathematics',
    required: false
  })
  @Column({ length: 100, nullable: true })
  department: string;

  @ApiProperty({
    description: 'Educational qualification',
    example: 'M.Sc. Mathematics, B.Ed',
    required: false
  })
  @Column({ nullable: true })
  qualification: string;

  @ApiProperty({
    description: 'Areas of specialization',
    example: ['Algebra', 'Calculus', 'Geometry'],
    type: 'array',
    items: { type: 'string' }
  })
  @Column({ type: 'jsonb', nullable: true })
  specialization: string[];

  @ApiProperty({
    description: 'Date of joining',
    example: '2024-01-15',
    format: 'date'
  })
  @Column({ type: 'date', name: 'joining_date' })
  joining_date: Date;

  @ApiProperty({
    description: 'Total years of experience',
    example: 8,
    minimum: 0
  })
  @Column({ name: 'experience_years', type: 'integer', default: 0 })
  experience_years: number;

  @ApiProperty({
    description: 'Previous work experience details',
    example: 'Worked at ABC School for 5 years as Mathematics Teacher',
    required: false
  })
  @Column({ name: 'previous_experience', type: 'text', nullable: true })
  previous_experience: string;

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
    description: 'Marital status',
    example: 'married',
    enum: ['single', 'married', 'divorced', 'widowed'],
    required: false
  })
  @Column({ name: 'marital_status', length: 20, nullable: true })
  marital_status: string;

  @ApiProperty({
    description: 'Primary email address',
    example: 'john.doe@school.edu'
  })
  @Column({ length: 100 })
  email: string;

  @ApiProperty({
    description: 'Alternate email address',
    example: 'john.doe@gmail.com',
    required: false
  })
  @Column({ name: 'alternate_email', length: 100, nullable: true })
  alternate_email: string;

  @ApiProperty({
    description: 'Primary phone number',
    example: '+1234567890'
  })
  @Column({ length: 20 })
  phone: string;

  @ApiProperty({
    description: 'Alternate phone number',
    example: '+0987654321',
    required: false
  })
  @Column({ name: 'alternate_phone', length: 20, nullable: true })
  alternate_phone: string;

  @ApiProperty({
    description: 'Emergency contact name',
    example: 'Jane Doe',
    required: false
  })
  @Column({ name: 'emergency_contact_name', length: 100, nullable: true })
  emergency_contact_name: string;

  @ApiProperty({
    description: 'Emergency contact phone',
    example: '+1122334455',
    required: false
  })
  @Column({ name: 'emergency_contact_phone', length: 20, nullable: true })
  emergency_contact_phone: string;

  @ApiProperty({
    description: 'Permanent address',
    example: '123 Main St, City, State - 123456',
    required: false
  })
  @Column({ name: 'permanent_address', type: 'text', nullable: true })
  permanent_address: string;

  @ApiProperty({
    description: 'Current address',
    example: '456 School Rd, City, State - 123456',
    required: false
  })
  @Column({ name: 'current_address', type: 'text', nullable: true })
  current_address: string;

  @ApiProperty({
    description: 'Bank name',
    example: 'State Bank',
    required: false
  })
  @Column({ name: 'bank_name', length: 100, nullable: true })
  bank_name: string;

  @ApiProperty({
    description: 'Bank account number',
    example: '1234567890',
    required: false
  })
  @Column({ name: 'bank_account_number', length: 50, nullable: true })
  bank_account_number: string;

  @ApiProperty({
    description: 'Bank IFSC code',
    example: 'SBIN0001234',
    required: false
  })
  @Column({ name: 'bank_ifsc_code', length: 20, nullable: true })
  bank_ifsc_code: string;

  @ApiProperty({
    description: 'PAN card number',
    example: 'ABCDE1234F',
    required: false
  })
  @Column({ name: 'pan_number', length: 10, nullable: true })
  pan_number: string;

  @ApiProperty({
    description: 'Salary structure details',
    example: {
      basic: 50000,
      hra: 25000,
      allowance: 10000,
      deductions: { pf: 6000, tax: 5000 }
    },
    // type: 'object'
  })
  @Column({ name: 'salary_structure', type: 'jsonb', nullable: true })
  salary_structure: Record<string, any>;

  @ApiProperty({
    description: 'Salary type',
    example: 'monthly',
    enum: ['hourly', 'daily', 'monthly', 'annual'],
    required: false
  })
  @Column({ name: 'salary_type', length: 20, nullable: true })
  salary_type: string;

  @ApiProperty({
    description: 'Documents metadata',
    example: {
      resume: { url: 'https://...', uploadedAt: '2024-01-15' },
      degree: { url: 'https://...', uploadedAt: '2024-01-15' }
    },
    // type: 'object'
  })
  @Column({ type: 'jsonb', nullable: true })
  documents: Record<string, any>;

  @ApiProperty({
    description: 'Account status',
    example: 'active',
    enum: ['active', 'inactive', 'suspended', 'resigned'],
    default: 'active'
  })
  @Column({ length: 20, default: 'active' })
  status: string;

  @ApiProperty({
    description: 'Additional metadata',
    example: { qualifications: [], certifications: [] },
    // type: 'object'
  })
  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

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