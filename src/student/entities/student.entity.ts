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

@Entity('students')
@Index(['school_id', 'admission_number'], { unique: true })
@Index(['school_id', 'email'], { unique: true })
@Index(['school_id', 'phone'], { unique: true })
export class Student {
  @ApiProperty({
    description: 'Unique identifier for the student',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid'
  })
  @PrimaryGeneratedColumn('uuid')
  _id: string;

  @ApiProperty({
    description: 'Reference to the school this student belongs to',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid'
  })
  @Column({ name: 'school_id', type: 'uuid' })
  school_id: string;

  @ApiProperty({
    description: 'Admission number/ID',
    example: 'ADM-2024-001'
  })
  @Column({ name: 'admission_number', length: 50 })
  admission_number: string;

  @ApiProperty({
    description: 'Student\'s full name',
    example: 'John Smith'
  })
  @Column({ length: 100 })
  name: string;

  @ApiProperty({
    description: 'Student\'s email address',
    example: 'john.smith@student.edu',
    required: false
  })
  @Column({ length: 100, nullable: true })
  email: string;

  @ApiProperty({
    description: 'Student\'s phone number',
    example: '+1234567890',
    required: false
  })
  @Column({ length: 20, nullable: true })
  phone: string;

  @ApiProperty({
    description: 'Date of birth',
    example: '2010-05-20',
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
    description: 'Blood group',
    example: 'O+',
    required: false
  })
  @Column({ name: 'blood_group', length: 5, nullable: true })
  blood_group: string;

  @ApiProperty({
    description: 'Student\'s address',
    example: '123 Main St, City, State',
    required: false
  })
  @Column({ type: 'text', nullable: true })
  address: string;

  @ApiProperty({
    description: 'City',
    example: 'New York',
    required: false
  })
  @Column({ length: 100, nullable: true })
  city: string;

  @ApiProperty({
    description: 'State',
    example: 'NY',
    required: false
  })
  @Column({ length: 100, nullable: true })
  state: string;

  @ApiProperty({
    description: 'Country',
    example: 'USA',
    required: false
  })
  @Column({ length: 100, nullable: true })
  country: string;

  @ApiProperty({
    description: 'Pincode/ZIP code',
    example: '10001',
    required: false
  })
  @Column({ length: 20, nullable: true })
  pincode: string;

  @ApiProperty({
    description: 'Father\'s name',
    example: 'Robert Smith',
    required: false
  })
  @Column({ name: 'father_name', length: 100, nullable: true })
  father_name: string;

  @ApiProperty({
    description: 'Father\'s phone number',
    example: '+1234567891',
    required: false
  })
  @Column({ name: 'father_phone', length: 20, nullable: true })
  father_phone: string;

  @ApiProperty({
    description: 'Father\'s email address',
    example: 'robert.smith@parent.com',
    required: false
  })
  @Column({ name: 'father_email', length: 100, nullable: true })
  father_email: string;

  @ApiProperty({
    description: 'Father\'s occupation',
    example: 'Engineer',
    required: false
  })
  @Column({ name: 'father_occupation', length: 100, nullable: true })
  father_occupation: string;

  @ApiProperty({
    description: 'Mother\'s name',
    example: 'Sarah Smith',
    required: false
  })
  @Column({ name: 'mother_name', length: 100, nullable: true })
  mother_name: string;

  @ApiProperty({
    description: 'Mother\'s phone number',
    example: '+1234567892',
    required: false
  })
  @Column({ name: 'mother_phone', length: 20, nullable: true })
  mother_phone: string;

  @ApiProperty({
    description: 'Mother\'s email address',
    example: 'sarah.smith@parent.com',
    required: false
  })
  @Column({ name: 'mother_email', length: 100, nullable: true })
  mother_email: string;

  @ApiProperty({
    description: 'Mother\'s occupation',
    example: 'Teacher',
    required: false
  })
  @Column({ name: 'mother_occupation', length: 100, nullable: true })
  mother_occupation: string;

  @ApiProperty({
    description: 'Guardian\'s name',
    example: 'Michael Johnson',
    required: false
  })
  @Column({ name: 'guardian_name', length: 100, nullable: true })
  guardian_name: string;

  @ApiProperty({
    description: 'Guardian\'s phone number',
    example: '+1234567893',
    required: false
  })
  @Column({ name: 'guardian_phone', length: 20, nullable: true })
  guardian_phone: string;

  @ApiProperty({
    description: 'Guardian\'s email address',
    example: 'guardian@parent.com',
    required: false
  })
  @Column({ name: 'guardian_email', length: 100, nullable: true })
  guardian_email: string;

  @ApiProperty({
    description: 'Guardian\'s relation to student',
    example: 'Uncle',
    required: false
  })
  @Column({ name: 'guardian_relation', length: 50, nullable: true })
  guardian_relation: string;

  @ApiProperty({
    description: 'Previous school name',
    example: 'Greenwood Elementary',
    required: false
  })
  @Column({ name: 'previous_school', length: 200, nullable: true })
  previous_school: string;

  @ApiProperty({
    description: 'Previous qualification/class completed',
    example: 'Grade 5',
    required: false
  })
  @Column({ name: 'previous_qualification', length: 100, nullable: true })
  previous_qualification: string;

  @ApiProperty({
    description: 'Date of admission',
    example: '2024-01-15',
    format: 'date'
  })
  @Column({ type: 'date', name: 'admission_date' })
  admission_date: Date;

  @ApiProperty({
    description: 'Current class/grade',
    example: '6-A'
  })
  @Column({ name: 'current_class', length: 50 })
  current_class: string;

  @ApiProperty({
    description: 'Section',
    example: 'A',
    required: false
  })
  @Column({ length: 10, nullable: true })
  section: string;

  @ApiProperty({
    description: 'Roll number',
    example: '101',
    required: false
  })
  @Column({ name: 'roll_number', length: 20, nullable: true })
  roll_number: string;

  @ApiProperty({
    description: 'Batch/Group ID',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid',
    required: false
  })
  @Column({ name: 'batch_id', type: 'uuid', nullable: true })
  batch_id: string;

  @ApiProperty({
    description: 'Student age',
    example: 14,
    required: false
  })
  @Column({ type: 'integer', nullable: true })
  age: number;

  @ApiProperty({
    description: 'Documents metadata',
    example: {
      birthCertificate: { url: 'https://...', uploadedAt: '2024-01-15' },
      reportCard: { url: 'https://...', uploadedAt: '2024-01-15' }
    },
    // type: 'object'
  })
  @Column({ type: 'jsonb', nullable: true })
  documents: Record<string, any>;

  @ApiProperty({
    description: 'Student photo URL',
    example: 'https://storage.example.com/student-photos/123.jpg',
    required: false
  })
  @Column({ name: 'student_photo_url', length: 500, nullable: true })
  student_photo_url: string;

  @ApiProperty({
    description: 'Student status',
    example: 'active',
    enum: ['active', 'inactive', 'suspended', 'transferred', 'graduated', 'expelled'],
    default: 'active'
  })
  @Column({ length: 20, default: 'active' })
  status: string;

  @ApiProperty({
    description: 'Reason for leaving (if applicable)',
    example: 'Family relocated to another city',
    required: false
  })
  @Column({ name: 'leaving_reason', type: 'text', nullable: true })
  leaving_reason: string;

  @ApiProperty({
    description: 'Date of leaving (if applicable)',
    example: '2024-12-20',
    format: 'date',
    required: false
  })
  @Column({ name: 'leaving_date', type: 'date', nullable: true })
  leaving_date: Date;

  @ApiProperty({
    description: 'Is alumni',
    example: false,
    default: false
  })
  @Column({ name: 'is_alumni', type: 'boolean', default: false })
  is_alumni: boolean;

  @ApiProperty({
    description: 'Is promoted to next class',
    example: false,
    default: false
  })
  @Column({ name: 'is_promoted', type: 'boolean', default: false })
  is_promoted: boolean;

  @ApiProperty({
    description: 'Additional notes',
    example: 'Excellent in mathematics, needs improvement in English',
    required: false
  })
  @Column({ type: 'text', nullable: true })
  notes: string;

  @ApiProperty({
    description: 'Additional metadata',
    example: { 
      extracurricular: ['football', 'debate'],
      medicalConditions: ['asthma'],
      emergencyContacts: []
    },
    // type: 'object'
  })
  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @ApiProperty({
    description: 'Student creation timestamp',
    example: '2024-01-15T10:30:00Z',
    format: 'date-time'
  })
  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @ApiProperty({
    description: 'Student last update timestamp',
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