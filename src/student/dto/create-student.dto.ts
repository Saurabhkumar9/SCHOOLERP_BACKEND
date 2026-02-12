import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsEmail,
  IsOptional,
  IsDateString,
  IsNumber,
  IsEnum,
  IsArray,
  IsObject,
  IsUUID,
  IsPhoneNumber,
  MaxLength,
  MinLength,
  IsNotEmpty,
  IsBoolean,
  Min,
  Max,
} from 'class-validator';
import { Type } from 'class-transformer';

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other'
}

export enum BloodGroup {
  A_POSITIVE = 'A+',
  A_NEGATIVE = 'A-',
  B_POSITIVE = 'B+',
  B_NEGATIVE = 'B-',
  AB_POSITIVE = 'AB+',
  AB_NEGATIVE = 'AB-',
  O_POSITIVE = 'O+',
  O_NEGATIVE = 'O-'
}

export enum StudentStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  TRANSFERRED = 'transferred',
  GRADUATED = 'graduated',
  EXPELLED = 'expelled'
}

export class DocumentsDto {
  @ApiPropertyOptional({ description: 'Birth certificate details' })
  @IsOptional()
  @IsObject()
  birthCertificate?: Record<string, any>;

  @ApiPropertyOptional({ description: 'Report card details' })
  @IsOptional()
  @IsObject()
  reportCard?: Record<string, any>;

  @ApiPropertyOptional({ description: 'Transfer certificate details' })
  @IsOptional()
  @IsObject()
  transferCertificate?: Record<string, any>;

  @ApiPropertyOptional({ description: 'Medical records' })
  @IsOptional()
  @IsObject()
  medicalRecords?: Record<string, any>;

  @ApiPropertyOptional({ description: 'Other documents' })
  @IsOptional()
  @IsArray()
  other?: Record<string, any>[];
}

export class CreateStudentDto {
  @ApiProperty({
    description: 'School ID the student belongs to',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid'
  })
  @IsUUID()
  @IsNotEmpty()
  school_id: string;

  @ApiProperty({
    description: 'Admission number/ID',
    example: 'ADM-2024-001',
    maxLength: 50
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  admission_number: string;

  @ApiProperty({
    description: 'Student\'s full name',
    example: 'John Smith',
    maxLength: 100
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @ApiPropertyOptional({
    description: 'Student\'s email address',
    example: 'john.smith@student.edu',
    maxLength: 100
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(100)
  email?: string;

  @ApiPropertyOptional({
    description: 'Student\'s phone number',
    example: '+1234567890',
    maxLength: 20
  })
  @IsOptional()
  @IsPhoneNumber()
  @MaxLength(20)
  phone?: string;

  @ApiProperty({
    description: 'Date of birth',
    example: '2010-05-20',
    format: 'date'
  })
  @IsDateString()
  @IsNotEmpty()
  date_of_birth: Date;

  @ApiProperty({
    description: 'Gender',
    example: 'male',
    enum: Gender
  })
  @IsEnum(Gender)
  @IsNotEmpty()
  gender: Gender;

  @ApiPropertyOptional({
    description: 'Blood group',
    example: 'O+',
    enum: BloodGroup
  })
  @IsOptional()
  @IsEnum(BloodGroup)
  blood_group?: BloodGroup;

  @ApiPropertyOptional({
    description: 'Student\'s address',
    example: '123 Main St, City, State'
  })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiPropertyOptional({
    description: 'City',
    example: 'New York',
    maxLength: 100
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  city?: string;

  @ApiPropertyOptional({
    description: 'State',
    example: 'NY',
    maxLength: 100
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  state?: string;

  @ApiPropertyOptional({
    description: 'Country',
    example: 'USA',
    maxLength: 100
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  country?: string;

  @ApiPropertyOptional({
    description: 'Pincode/ZIP code',
    example: '10001',
    maxLength: 20
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  pincode?: string;

  @ApiPropertyOptional({
    description: 'Father\'s name',
    example: 'Robert Smith',
    maxLength: 100
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  father_name?: string;

  @ApiPropertyOptional({
    description: 'Father\'s phone number',
    example: '+1234567891',
    maxLength: 20
  })
  @IsOptional()
  @IsPhoneNumber()
  @MaxLength(20)
  father_phone?: string;

  @ApiPropertyOptional({
    description: 'Father\'s email address',
    example: 'robert.smith@parent.com',
    maxLength: 100
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(100)
  father_email?: string;

  @ApiPropertyOptional({
    description: 'Father\'s occupation',
    example: 'Engineer',
    maxLength: 100
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  father_occupation?: string;

  @ApiPropertyOptional({
    description: 'Mother\'s name',
    example: 'Sarah Smith',
    maxLength: 100
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  mother_name?: string;

  @ApiPropertyOptional({
    description: 'Mother\'s phone number',
    example: '+1234567892',
    maxLength: 20
  })
  @IsOptional()
  @IsPhoneNumber()
  @MaxLength(20)
  mother_phone?: string;

  @ApiPropertyOptional({
    description: 'Mother\'s email address',
    example: 'sarah.smith@parent.com',
    maxLength: 100
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(100)
  mother_email?: string;

  @ApiPropertyOptional({
    description: 'Mother\'s occupation',
    example: 'Teacher',
    maxLength: 100
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  mother_occupation?: string;

  @ApiPropertyOptional({
    description: 'Guardian\'s name',
    example: 'Michael Johnson',
    maxLength: 100
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  guardian_name?: string;

  @ApiPropertyOptional({
    description: 'Guardian\'s phone number',
    example: '+1234567893',
    maxLength: 20
  })
  @IsOptional()
  @IsPhoneNumber()
  @MaxLength(20)
  guardian_phone?: string;

  @ApiPropertyOptional({
    description: 'Guardian\'s email address',
    example: 'guardian@parent.com',
    maxLength: 100
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(100)
  guardian_email?: string;

  @ApiPropertyOptional({
    description: 'Guardian\'s relation to student',
    example: 'Uncle',
    maxLength: 50
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  guardian_relation?: string;

  @ApiPropertyOptional({
    description: 'Previous school name',
    example: 'Greenwood Elementary',
    maxLength: 200
  })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  previous_school?: string;

  @ApiPropertyOptional({
    description: 'Previous qualification/class completed',
    example: 'Grade 5',
    maxLength: 100
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  previous_qualification?: string;

  @ApiProperty({
    description: 'Date of admission',
    example: '2024-01-15',
    format: 'date'
  })
  @IsDateString()
  @IsNotEmpty()
  admission_date: Date;

  @ApiProperty({
    description: 'Current class/grade',
    example: '6-A',
    maxLength: 50
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  current_class: string;

  @ApiPropertyOptional({
    description: 'Section',
    example: 'A',
    maxLength: 10
  })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  section?: string;

  @ApiPropertyOptional({
    description: 'Roll number',
    example: '101',
    maxLength: 20
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  roll_number?: string;

  @ApiPropertyOptional({
    description: 'Batch/Group ID',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid'
  })
  @IsOptional()
  @IsUUID()
  batch_id?: string;

  @ApiPropertyOptional({
    description: 'Student age',
    example: 14,
    minimum: 1,
    maximum: 100
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(100)
  age?: number;

  @ApiPropertyOptional({
    description: 'Documents metadata',
    type: DocumentsDto
  })
  @IsOptional()
//   @ValidateNested()
  @Type(() => DocumentsDto)
  documents?: DocumentsDto;

  @ApiPropertyOptional({
    description: 'Student photo URL',
    example: 'https://storage.example.com/student-photos/123.jpg',
    maxLength: 500
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  student_photo_url?: string;

  @ApiPropertyOptional({
    description: 'Student status',
    example: 'active',
    enum: StudentStatus,
    default: StudentStatus.ACTIVE
  })
  @IsOptional()
  @IsEnum(StudentStatus)
  status?: StudentStatus;

  @ApiPropertyOptional({
    description: 'Reason for leaving (if applicable)',
    example: 'Family relocated to another city'
  })
  @IsOptional()
  @IsString()
  leaving_reason?: string;

  @ApiPropertyOptional({
    description: 'Date of leaving (if applicable)',
    example: '2024-12-20',
    format: 'date'
  })
  @IsOptional()
  @IsDateString()
  leaving_date?: Date;

  @ApiPropertyOptional({
    description: 'Is alumni',
    example: false,
    default: false
  })
  @IsOptional()
  @IsBoolean()
  is_alumni?: boolean;

  @ApiPropertyOptional({
    description: 'Is promoted to next class',
    example: false,
    default: false
  })
  @IsOptional()
  @IsBoolean()
  is_promoted?: boolean;

  @ApiPropertyOptional({
    description: 'Additional notes',
    example: 'Excellent in mathematics, needs improvement in English'
  })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({
    description: 'Additional metadata',
    example: { 
      extracurricular: ['football', 'debate'],
      medicalConditions: ['asthma'],
      emergencyContacts: []
    },
    // type: 'object'
  })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}