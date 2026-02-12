import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SchoolBasicInfo {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  id: string;

  @ApiProperty({ example: 'Greenwood International School' })
  name: string;

  @ApiProperty({ example: 'GIS' })
  code: string;
}

export class StudentResponseDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  _id: string;

  @ApiProperty({ type: SchoolBasicInfo })
  school: SchoolBasicInfo;

  @ApiProperty({ example: 'ADM-2024-001' })
  admission_number: string;

  @ApiProperty({ example: 'John Smith' })
  name: string;

  @ApiPropertyOptional({ example: 'john.smith@student.edu' })
  email?: string;

  @ApiPropertyOptional({ example: '+1234567890' })
  phone?: string;

  @ApiProperty({ example: '2010-05-20' })
  date_of_birth: Date;

  @ApiProperty({ example: 'male' })
  gender: string;

  @ApiPropertyOptional({ example: 'O+' })
  blood_group?: string;

  @ApiPropertyOptional({ example: '123 Main St, City, State' })
  address?: string;

  @ApiPropertyOptional({ example: 'New York' })
  city?: string;

  @ApiPropertyOptional({ example: 'NY' })
  state?: string;

  @ApiPropertyOptional({ example: 'USA' })
  country?: string;

  @ApiPropertyOptional({ example: '10001' })
  pincode?: string;

  @ApiPropertyOptional({ example: 'Robert Smith' })
  father_name?: string;

  @ApiPropertyOptional({ example: '+1234567891' })
  father_phone?: string;

  @ApiPropertyOptional({ example: 'robert.smith@parent.com' })
  father_email?: string;

  @ApiPropertyOptional({ example: 'Engineer' })
  father_occupation?: string;

  @ApiPropertyOptional({ example: 'Sarah Smith' })
  mother_name?: string;

  @ApiPropertyOptional({ example: '+1234567892' })
  mother_phone?: string;

  @ApiPropertyOptional({ example: 'sarah.smith@parent.com' })
  mother_email?: string;

  @ApiPropertyOptional({ example: 'Teacher' })
  mother_occupation?: string;

  @ApiPropertyOptional({ example: 'Michael Johnson' })
  guardian_name?: string;

  @ApiPropertyOptional({ example: '+1234567893' })
  guardian_phone?: string;

  @ApiPropertyOptional({ example: 'guardian@parent.com' })
  guardian_email?: string;

  @ApiPropertyOptional({ example: 'Uncle' })
  guardian_relation?: string;

  @ApiPropertyOptional({ example: 'Greenwood Elementary' })
  previous_school?: string;

  @ApiPropertyOptional({ example: 'Grade 5' })
  previous_qualification?: string;

  @ApiProperty({ example: '2024-01-15' })
  admission_date: Date;

  @ApiProperty({ example: '6-A' })
  current_class: string;

  @ApiPropertyOptional({ example: 'A' })
  section?: string;

  @ApiPropertyOptional({ example: '101' })
  roll_number?: string;

  @ApiPropertyOptional({ example: '550e8400-e29b-41d4-a716-446655440000' })
  batch_id?: string;

  @ApiPropertyOptional({ example: 14 })
  age?: number;

  @ApiPropertyOptional({
    example: {
      birthCertificate: { url: 'https://...', uploadedAt: '2024-01-15' }
    }
  })
  documents?: Record<string, any>;

  @ApiPropertyOptional({ example: 'https://storage.example.com/student-photos/123.jpg' })
  student_photo_url?: string;

  @ApiProperty({ example: 'active' })
  status: string;

  @ApiPropertyOptional({ example: 'Family relocated to another city' })
  leaving_reason?: string;

  @ApiPropertyOptional({ example: '2024-12-20' })
  leaving_date?: Date;

  @ApiProperty({ example: false })
  is_alumni: boolean;

  @ApiProperty({ example: false })
  is_promoted: boolean;

  @ApiPropertyOptional({ example: 'Excellent in mathematics, needs improvement in English' })
  notes?: string;

  @ApiPropertyOptional({
    example: { extracurricular: ['football', 'debate'], medicalConditions: ['asthma'] }
  })
  metadata?: Record<string, any>;

  @ApiProperty({ example: '2024-01-15T10:30:00Z' })
  created_at: Date;

  @ApiProperty({ example: '2024-01-15T10:30:00Z' })
  updated_at: Date;
}