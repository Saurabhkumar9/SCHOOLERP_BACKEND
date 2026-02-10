// src/school/dto/school-response.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class SchoolResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  code: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  phone: string;

  @ApiProperty({ nullable: true })
  alternatePhone: string;

  @ApiProperty({ nullable: true })
  website: string;

  @ApiProperty()
  address: string;

  @ApiProperty()
  city: string;

  @ApiProperty()
  state: string;

  @ApiProperty()
  country: string;

  @ApiProperty()
  pincode: string;

  @ApiProperty()
  timezone: string;

  @ApiProperty()
  currency: string;

  @ApiProperty()
  language: string;

  @ApiProperty()
  dateFormat: string;

  @ApiProperty()
  academicYearStartMonth: number;

  @ApiProperty()
  academicYearEndMonth: number;

  @ApiProperty()
  status: string;

  @ApiProperty()
  organizationType: string;

  @ApiProperty()
  category: string;

  @ApiProperty()
  establishedYear: number;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty({ nullable: true })
  logoUrl: string;

  @ApiProperty({ nullable: true })
  coverImageUrl: string;
}