import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
  BeforeInsert,
  BeforeUpdate,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { School } from '../../school/entity/school.entity';
import * as bcrypt from 'bcrypt';

@Entity('students')
@Index(['school_id', 'admission_number'], { unique: true })
@Index(['school_id', 'email'], { unique: true })
@Index(['school_id', 'phone'], { unique: true })
export class Student {
  @ApiProperty({
    description: 'Unique identifier for the student',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'Reference to the school this student belongs to',
    example: '550e8400-e29b-41d4-a716-446655440000',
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
    description: 'Date of birth',
    example: '2010-05-20',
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
    description: 'Father\'s name',
    example: 'Robert Smith',
    required: false
  })
  @Column({ name: 'father_name', length: 100, nullable: true })
  father_name: string;

  @ApiProperty({
    description: 'Mother\'s name',
    example: 'Sarah Smith',
    required: false
  })
  @Column({ name: 'mother_name', length: 100, nullable: true })
  mother_name: string;

  @ApiProperty({
    description: 'Student\'s address',
    example: '123 Main St, City, State',
    required: false
  })
  @Column({ type: 'text', nullable: true })
  address: string;

  @ApiProperty({
    description: 'Current class/grade',
    example: '6'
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
    description: 'Date of admission',
    example: '2024-01-15',
  })
  @Column({ type: 'date', name: 'admission_date' })
  admission_date: Date;

  @ApiProperty({
    description: 'Student password for login',
    example: 'hashed_password',
  })
  @Column({ nullable: false })
  password: string;

  @ApiProperty({
    description: 'Student status',
    example: 'active',
    enum: ['active', 'inactive', 'suspended', 'transferred', 'graduated'],
    default: 'active'
  })
  @Column({ length: 20, default: 'active' })
  status: string;

  @ApiProperty({
    description: 'Student creation timestamp',
    example: '2024-01-15T10:30:00Z',
  })
  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @ApiProperty({
    description: 'Student last update timestamp',
    example: '2024-01-15T10:30:00Z',
  })
  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;

  // Relations
  @ManyToOne(() => School, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'school_id' })
  school: School;

  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    if (this.password && !this.password.startsWith('$2b$')) {
      this.password = await bcrypt.hash(this.password, 10);
    }
  }
}