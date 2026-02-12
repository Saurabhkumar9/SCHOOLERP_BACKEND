import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsEmail,
  IsOptional,
  IsDateString,
  IsNumber,
  Min,
  IsEnum,
  IsArray,
  IsObject,
  ValidateNested,
  IsUUID,
  IsPhoneNumber,
  MaxLength,
  MinLength,
  IsNotEmpty,
} from 'class-validator';
import { Type } from 'class-transformer';

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other'
}

export enum MaritalStatus {
  SINGLE = 'single',
  MARRIED = 'married',
  DIVORCED = 'divorced',
  WIDOWED = 'widowed'
}

export enum SalaryType {
  HOURLY = 'hourly',
  DAILY = 'daily',
  MONTHLY = 'monthly',
  ANNUAL = 'annual'
}

export enum TeacherStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  RESIGNED = 'resigned'
}

export class SalaryStructureDto {
  @ApiPropertyOptional({ description: 'Basic salary', example: 50000 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  basic?: number;

  @ApiPropertyOptional({ description: 'House rent allowance', example: 25000 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  hra?: number;

  @ApiPropertyOptional({ description: 'Transport allowance', example: 5000 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  transport_allowance?: number;

  @ApiPropertyOptional({ description: 'Medical allowance', example: 3000 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  medical_allowance?: number;

  @ApiPropertyOptional({ description: 'Special allowance', example: 2000 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  special_allowance?: number;

  @ApiPropertyOptional({ description: 'Bonus amount', example: 10000 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  bonus?: number;

  @ApiPropertyOptional({
    description: 'Deductions',
    example: { pf: 6000, tax: 5000, insurance: 1000 }
  })
  @IsOptional()
  @IsObject()
  deductions?: Record<string, number>;
}

export class CreateTeacherDto {
  @ApiProperty({
    description: 'School ID the teacher belongs to',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid'
  })
  @IsUUID()
  @IsNotEmpty()
  school_id: string;

  @ApiProperty({
    description: 'Employee ID/Code',
    example: 'EMP-2024-001',
    maxLength: 50
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  employee_id: string;

  @ApiProperty({
    description: 'Teacher\'s full name',
    example: 'John Doe',
    maxLength: 100
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @ApiPropertyOptional({
    description: 'Professional designation',
    example: 'Senior Teacher',
    maxLength: 100
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  designation?: string;

  @ApiPropertyOptional({
    description: 'Department',
    example: 'Mathematics',
    maxLength: 100
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  department?: string;

  @ApiPropertyOptional({
    description: 'Educational qualification',
    example: 'M.Sc. Mathematics, B.Ed'
  })
  @IsOptional()
  @IsString()
  qualification?: string;

  @ApiPropertyOptional({
    description: 'Areas of specialization',
    example: ['Algebra', 'Calculus', 'Geometry'],
    type: [String]
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  specialization?: string[];

  @ApiProperty({
    description: 'Date of joining',
    example: '2024-01-15',
    format: 'date'
  })
  @IsDateString()
  @IsNotEmpty()
  joining_date: Date;

  @ApiPropertyOptional({
    description: 'Total years of experience',
    example: 8,
    minimum: 0
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  experience_years?: number;

  @ApiPropertyOptional({
    description: 'Previous work experience details',
    example: 'Worked at ABC School for 5 years as Mathematics Teacher'
  })
  @IsOptional()
  @IsString()
  previous_experience?: string;

  @ApiProperty({
    description: 'Date of birth',
    example: '1990-05-20',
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
    description: 'Marital status',
    example: 'married',
    enum: MaritalStatus
  })
  @IsOptional()
  @IsEnum(MaritalStatus)
  marital_status?: MaritalStatus;

  @ApiProperty({
    description: 'Primary email address',
    example: 'john.doe@school.edu',
    maxLength: 100
  })
  @IsEmail()
  @IsNotEmpty()
  @MaxLength(100)
  email: string;

  @ApiPropertyOptional({
    description: 'Alternate email address',
    example: 'john.doe@gmail.com',
    maxLength: 100
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(100)
  alternate_email?: string;

  @ApiProperty({
    description: 'Primary phone number',
    example: '+1234567890',
    maxLength: 20
  })
  @IsPhoneNumber()
  @IsNotEmpty()
  @MaxLength(20)
  phone: string;

  @ApiPropertyOptional({
    description: 'Alternate phone number',
    example: '+0987654321',
    maxLength: 20
  })
  @IsOptional()
  @IsPhoneNumber()
  @MaxLength(20)
  alternate_phone?: string;

  @ApiPropertyOptional({
    description: 'Emergency contact name',
    example: 'Jane Doe',
    maxLength: 100
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  emergency_contact_name?: string;

  @ApiPropertyOptional({
    description: 'Emergency contact phone',
    example: '+1122334455',
    maxLength: 20
  })
  @IsOptional()
  @IsPhoneNumber()
  @MaxLength(20)
  emergency_contact_phone?: string;

  @ApiPropertyOptional({
    description: 'Permanent address',
    example: '123 Main St, City, State - 123456'
  })
  @IsOptional()
  @IsString()
  permanent_address?: string;

  @ApiPropertyOptional({
    description: 'Current address',
    example: '456 School Rd, City, State - 123456'
  })
  @IsOptional()
  @IsString()
  current_address?: string;

  @ApiPropertyOptional({
    description: 'Bank name',
    example: 'State Bank',
    maxLength: 100
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  bank_name?: string;

  @ApiPropertyOptional({
    description: 'Bank account number',
    example: '1234567890',
    maxLength: 50
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  bank_account_number?: string;

  @ApiPropertyOptional({
    description: 'Bank IFSC code',
    example: 'SBIN0001234',
    maxLength: 20
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  bank_ifsc_code?: string;

  @ApiPropertyOptional({
    description: 'PAN card number',
    example: 'ABCDE1234F',
    maxLength: 10,
    minLength: 10
  })
  @IsOptional()
  @IsString()
  @MinLength(10)
  @MaxLength(10)
  pan_number?: string;

  @ApiPropertyOptional({
    description: 'Salary structure',
    type: SalaryStructureDto
  })
  @IsOptional()
  @ValidateNested()
  @Type(() => SalaryStructureDto)
  salary_structure?: SalaryStructureDto;

  @ApiPropertyOptional({
    description: 'Salary type',
    example: 'monthly',
    enum: SalaryType
  })
  @IsOptional()
  @IsEnum(SalaryType)
  salary_type?: SalaryType;

  @ApiPropertyOptional({
    description: 'Documents metadata',
    example: {
      resume: { url: 'https://...', filename: 'resume.pdf' },
      degree: { url: 'https://...', filename: 'degree.pdf' }
    },
    // type: 'object'
  })
  @IsOptional()
  @IsObject()
  documents?: Record<string, any>;

  @ApiPropertyOptional({
    description: 'Account status',
    example: 'active',
    enum: TeacherStatus,
    default: TeacherStatus.ACTIVE
  })
  @IsOptional()
  @IsEnum(TeacherStatus)
  status?: TeacherStatus;

  @ApiPropertyOptional({
    description: 'Additional metadata',
    example: { qualifications: [], certifications: [] },
    // type: 'object'
  })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;

  @ApiPropertyOptional({
    description: 'User ID to link with existing user account',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid'
  })
  @IsOptional()
  @IsUUID()
  user_id?: string;
}