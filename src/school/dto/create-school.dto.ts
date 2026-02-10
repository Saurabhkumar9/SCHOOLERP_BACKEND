// src/school/dto/create-school.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { 
  IsString, 
  IsEmail, 
  IsPhoneNumber, 
  IsOptional, 
  IsNumber, 
  IsIn, 
  Min, 
  Max 
} from 'class-validator';

export class CreateSchoolDto {
  @ApiProperty({ example: 'ABC International School' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'info@abcschool.edu' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '+919876543210' })
  @IsPhoneNumber('IN')
  phone: string;

  @ApiPropertyOptional({ example: '+911234567890' })
  @IsOptional()
  @IsPhoneNumber('IN')
  alternatePhone?: string;

  @ApiProperty({ example: '123 Main Street, Education City' })
  @IsString()
  address: string;

  @ApiProperty({ example: 'Mumbai' })
  @IsString()
  city: string;

  @ApiProperty({ example: 'Maharashtra' })
  @IsString()
  state: string;

  @ApiProperty({ example: 'India' })
  @IsString()
  country: string;

  @ApiProperty({ example: '400001' })
  @IsString()
  pincode: string;

  @ApiPropertyOptional({ example: 'Asia/Kolkata' })
  @IsOptional()
  @IsString()
  timezone?: string;

  @ApiPropertyOptional({ example: 'INR' })
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiPropertyOptional({ example: 'en' })
  @IsOptional()
  @IsString()
  language?: string;

  @ApiPropertyOptional({ example: 'DD/MM/YYYY' })
  @IsOptional()
  @IsString()
  dateFormat?: string;

  @ApiPropertyOptional({ example: 4, description: 'Month number (1-12)' })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(12)
  academicYearStartMonth?: number;

  @ApiPropertyOptional({ example: 3, description: 'Month number (1-12)' })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(12)
  academicYearEndMonth?: number;

  @ApiPropertyOptional({ example: 'Private' })
  @IsOptional()
  @IsString()
  organizationType?: string;

  @ApiPropertyOptional({ example: 'CBSE' })
  @IsOptional()
  @IsString()
  category?: string;

  @ApiPropertyOptional({ example: 1995 })
  @IsOptional()
  @IsNumber()
  establishedYear?: number;

  @ApiPropertyOptional({ example: 'https://example.com/logo.png' })
  @IsOptional()
  @IsString()
  logoUrl?: string;

  @ApiPropertyOptional({ example: 'https://example.com/cover.jpg' })
  @IsOptional()
  @IsString()
  coverImageUrl?: string;

  @ApiPropertyOptional({ example: 'https://www.abcschool.edu' })
  @IsOptional()
  @IsString()
  website?: string;
}