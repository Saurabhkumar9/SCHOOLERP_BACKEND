import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { 
  IsString, 
  IsNumber, 
  IsBoolean, 
  IsArray, 
  IsOptional, 
  IsInt, 
  ValidateNested, 
  IsNotEmpty, 
  Min, 
  Max,
  IsDateString,
  IsUUID,
  Validate
} from 'class-validator';
import { IsEntityExists } from '../../common/validators/is-entity-exists.validator';
import { School } from '../../school/entity/school.entity';
import { AcademicSession } from '../../academic/entity/academic-session.entity';
import { ClassEntity } from '../../class/entity/class.entity';

export class FeeComponentDto {
  @ApiProperty({ description: 'Name of the fee component', example: 'Tuition Fee' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'Amount for this component', example: 5000.00 })
  @IsNumber()
  @Min(0)
  amount: number;

  @ApiPropertyOptional({ description: 'Description of the fee component', example: 'Annual tuition fee' })
  @IsOptional()
  @IsString()
  description?: string;
}

export class DueDateDto {
  @ApiProperty({ description: 'Installment number', example: 1 })
  @IsInt()
  @Min(1)
  installment: number;

  @ApiProperty({ description: 'Due date in ISO format', example: '2024-04-15' })
  @IsDateString()
  due_date: string;

  @ApiProperty({ description: 'Percentage or amount due for this installment', example: 25 })
  @IsNumber()
  @Min(0)
  @Max(100)
  percentage: number;
}

export class CreateFeeStructureDto {
  @ApiProperty({ 
    description: 'School ID', 
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid'
  })
  @IsUUID()
  @Validate(IsEntityExists, [School, 'id'], {
    message: 'School does not exist'
  })
  school_id: string;

  @ApiProperty({ 
    description: 'Academic session ID', 
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid'
  })
  @IsUUID()
  @Validate(IsEntityExists, [AcademicSession, 'id'], {
    message: 'Academic session does not exist'
  })
  session_id: string;

  @ApiProperty({ description: 'Name of the fee structure', example: 'Grade 10 Annual Fees 2024' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ 
    description: 'Class ID', 
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid'
  })
  @IsUUID()
  @Validate(IsEntityExists, [ClassEntity, 'id'], {
    message: 'Class does not exist'
  })
  class_id: string;

  @ApiProperty({ 
    type: [FeeComponentDto],
    description: 'Fee components breakdown'
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FeeComponentDto)
  components: FeeComponentDto[];

  @ApiProperty({ description: 'Total fee amount', example: 10000.00 })
  @IsNumber()
  @Min(0)
  total_amount: number;

  @ApiProperty({ 
    description: 'Frequency of fee payment',
    example: 'annual',
    enum: ['annual', 'semi_annual', 'quarterly', 'monthly', 'custom']
  })
  @IsString()
  @IsNotEmpty()
  frequency: string;

  @ApiProperty({ description: 'Number of installments', example: 4 })
  @IsInt()
  @Min(1)
  installments: number;

  @ApiProperty({ 
    type: [DueDateDto],
    description: 'Due dates for each installment'
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DueDateDto)
  due_dates: DueDateDto[];

  @ApiPropertyOptional({ description: 'Late fee per day', example: 50.00 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  late_fee_per_day?: number;

  @ApiPropertyOptional({ description: 'Whether the fee structure is active', example: true })
  @IsOptional()
  @IsBoolean()
  is_active?: boolean;

  @ApiPropertyOptional({ description: 'Applies to new admissions', example: true })
  @IsOptional()
  @IsBoolean()
  applies_to_new_admissions?: boolean;
}