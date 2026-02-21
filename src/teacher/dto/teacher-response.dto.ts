import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SchoolBasicInfo {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  id: string;

  @ApiProperty({ example: 'Greenwood International School' })
  name: string;

  @ApiProperty({ example: 'GIS' })
  code: string;
}

export class TeacherResponseDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  _id: string;

  @ApiProperty({ type: SchoolBasicInfo })
  school: SchoolBasicInfo;

  @ApiProperty({ example: 'EMP-2024-001' })
  employee_id: string;

  @ApiProperty({ example: 'John Doe' })
  name: string;

  @ApiProperty({ example: '1990-05-20' })
  date_of_birth: Date;

  @ApiProperty({ example: 'male' })
  gender: string;

  @ApiProperty({ example: 'john.doe@school.edu' })
  email: string;

  @ApiProperty({ example: '+1234567890' })
  phone: string;

  @ApiProperty({ example: '2024-01-15' })
  joining_date: Date;

  @ApiPropertyOptional({ example: '456 School Rd, City' })
  current_address?: string;

  @ApiProperty({ example: 'active' })
  status: string;

  @ApiProperty({ example: '2024-01-15T10:30:00Z' })
  created_at: Date;

  @ApiProperty({ example: '2024-01-15T10:30:00Z' })
  updated_at: Date;
}