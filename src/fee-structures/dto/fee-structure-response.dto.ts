import { ApiProperty } from '@nestjs/swagger';

export class FeeComponentResponseDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  amount: number;

  @ApiProperty({ required: false })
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

export class FeeStructureResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  school_id: number;

  @ApiProperty()
  session_id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  class_id: number;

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
}