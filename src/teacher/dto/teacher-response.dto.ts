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

  @ApiPropertyOptional({ example: 'Senior Teacher' })
  designation?: string;

  @ApiPropertyOptional({ example: 'Mathematics' })
  department?: string;

  @ApiPropertyOptional({ example: 'M.Sc. Mathematics, B.Ed' })
  qualification?: string;

  @ApiPropertyOptional({ example: ['Algebra', 'Calculus'] })
  specialization?: string[];

  @ApiProperty({ example: '2024-01-15' })
  joining_date: Date;

  @ApiProperty({ example: 8 })
  experience_years: number;

  @ApiPropertyOptional({ example: 'Worked at ABC School for 5 years' })
  previous_experience?: string;

  @ApiProperty({ example: '1990-05-20' })
  date_of_birth: Date;

  @ApiProperty({ example: 'male' })
  gender: string;

  @ApiPropertyOptional({ example: 'married' })
  marital_status?: string;

  @ApiProperty({ example: 'john.doe@school.edu' })
  email: string;

  @ApiPropertyOptional({ example: 'john.doe@gmail.com' })
  alternate_email?: string;

  @ApiProperty({ example: '+1234567890' })
  phone: string;

  @ApiPropertyOptional({ example: '+0987654321' })
  alternate_phone?: string;

  @ApiPropertyOptional({ example: 'Jane Doe' })
  emergency_contact_name?: string;

  @ApiPropertyOptional({ example: '+1122334455' })
  emergency_contact_phone?: string;

  @ApiPropertyOptional({ example: '123 Main St, City' })
  permanent_address?: string;

  @ApiPropertyOptional({ example: '456 School Rd, City' })
  current_address?: string;

  @ApiPropertyOptional({ example: 'State Bank' })
  bank_name?: string;

  @ApiPropertyOptional({ example: '1234567890' })
  bank_account_number?: string;

  @ApiPropertyOptional({ example: 'SBIN0001234' })
  bank_ifsc_code?: string;

  @ApiPropertyOptional({ example: 'ABCDE1234F' })
  pan_number?: string;

  @ApiPropertyOptional({
    example: { basic: 50000, hra: 25000, allowances: { transport: 5000 } }
  })
  salary_structure?: Record<string, any>;

  @ApiPropertyOptional({ example: 'monthly' })
  salary_type?: string;

  @ApiPropertyOptional({
    example: { resume: { url: 'https://...', uploadedAt: '2024-01-15' } }
  })
  documents?: Record<string, any>;

  @ApiProperty({ example: 'active' })
  status: string;

  @ApiPropertyOptional({ example: { qualifications: [], certifications: [] } })
  metadata?: Record<string, any>;

  @ApiProperty({ example: '2024-01-15T10:30:00Z' })
  created_at: Date;

  @ApiProperty({ example: '2024-01-15T10:30:00Z' })
  updated_at: Date;
}