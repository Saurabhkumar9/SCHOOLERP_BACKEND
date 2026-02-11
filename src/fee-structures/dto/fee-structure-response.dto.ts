import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class FeeComponentResponseDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  amount: number;

  @ApiPropertyOptional()
  description?: string;
}

export class DueDateResponseDto {
  @ApiProperty()
  installment: number;

  @ApiProperty()
  due_date: string;

  @ApiProperty()
  percentage: number;
}

export class SchoolInfoDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  code: string;
}

export class SessionInfoDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  code: string;

  @ApiProperty()
  start_date: Date;

  @ApiProperty()
  end_date: Date;
}

export class ClassInfoDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  code: string;

  @ApiPropertyOptional()
  grade_level?: number;

  @ApiPropertyOptional()
  section?: string;
}

export class FeeStructureResponseDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ format: 'uuid' })
  school_id: string;

  @ApiProperty({ format: 'uuid' })
  session_id: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ format: 'uuid' })
  class_id: string;

  @ApiProperty({ type: [FeeComponentResponseDto] })
  components: FeeComponentResponseDto[];

  @ApiProperty()
  total_amount: number;

  @ApiProperty()
  frequency: string;

  @ApiProperty()
  installments: number;

  @ApiProperty({ type: [DueDateResponseDto] })
  due_dates: DueDateResponseDto[];

  @ApiProperty()
  late_fee_per_day: number;

  @ApiProperty()
  is_active: boolean;

  @ApiProperty()
  applies_to_new_admissions: boolean;

  @ApiProperty()
  created_at: Date;

  @ApiProperty()
  updated_at: Date;

  // Optional relations
  @ApiPropertyOptional({ type: SchoolInfoDto })
  school?: SchoolInfoDto;

  @ApiPropertyOptional({ type: SessionInfoDto })
  academic_session?: SessionInfoDto;

  @ApiPropertyOptional({ type: ClassInfoDto })
  class?: ClassInfoDto;
}