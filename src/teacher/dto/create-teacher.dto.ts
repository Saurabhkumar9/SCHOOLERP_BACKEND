import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsEmail,
  IsOptional,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsUUID,
  IsPhoneNumber,
  MaxLength,
} from 'class-validator';

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other'
}

export enum TeacherStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  RESIGNED = 'resigned'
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

  @ApiProperty({
    description: 'Primary email address',
    example: 'john.doe@school.edu',
    maxLength: 100
  })
  @IsEmail()
  @IsNotEmpty()
  @MaxLength(100)
  email: string;

  @ApiProperty({
    description: 'Primary phone number',
    example: '+1234567890',
    maxLength: 20
  })
  @IsPhoneNumber()
  @IsNotEmpty()
  @MaxLength(20)
  phone: string;

  @ApiProperty({
    description: 'Date of joining',
    example: '2024-01-15',
    format: 'date'
  })
  @IsDateString()
  @IsNotEmpty()
  joining_date: Date;

  @ApiPropertyOptional({
    description: 'Current address',
    example: '456 School Rd, City, State - 123456'
  })
  @IsOptional()
  @IsString()
  current_address?: string;

  @ApiPropertyOptional({
    description: 'Account status',
    example: 'active',
    enum: TeacherStatus,
    default: TeacherStatus.ACTIVE
  })
  @IsOptional()
  @IsEnum(TeacherStatus)
  status?: TeacherStatus;
}