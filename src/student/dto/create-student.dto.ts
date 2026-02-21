import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsEmail,
  IsOptional,
  IsDateString,
  IsEnum,
  MinLength,
  Matches,
  IsUUID,
  IsNotEmpty,
} from 'class-validator';

export class CreateStudentDto {
  @ApiProperty({ description: 'School ID' })
  @IsUUID()
  @IsNotEmpty()
  school_id: string;

  @ApiProperty({ description: 'Student name' })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  name: string;

  @ApiProperty({ description: 'Admission number' })
  @IsString()
  @IsNotEmpty()
  admission_number: string;

  @ApiProperty({ description: 'Date of birth' })
  @IsDateString()
  @IsNotEmpty()
  date_of_birth: string;

  @ApiProperty({ enum: ['male', 'female', 'other'] })
  @IsEnum(['male', 'female', 'other'])
  @IsNotEmpty()
  gender: string;

  @ApiProperty({ required: false })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiProperty({ required: false })
  @IsString()
  @Matches(/^[0-9]{10}$/, { message: 'Phone number must be 10 digits' })
  @IsOptional()
  phone?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  father_name?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  mother_name?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  address?: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  current_class: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  section?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  roll_number?: string;

  @ApiProperty()
  @IsDateString()
  @IsNotEmpty()
  admission_date: string;

  @ApiProperty()
  @IsString()
  @MinLength(6)
  @IsNotEmpty()
  password: string;
}