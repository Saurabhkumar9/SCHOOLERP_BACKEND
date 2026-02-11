import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  CreateDateColumn, 
  UpdateDateColumn,
  Index 
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('fee_structures')
export class FeeStructure {
  @ApiProperty({ description: 'Unique identifier', example: 'uuid number' })
  @PrimaryGeneratedColumn('uuid')
  id: String;

  @ApiProperty({ description: 'School ID', example: 1 })
  @Column({ type: 'int', nullable: false })
  @Index()
  school_id: number;

  @ApiProperty({ description: 'Academic session ID', example: 1 })
  @Column({ type: 'int', nullable: false })
  @Index()
  session_id: number;

  @ApiProperty({ description: 'Name of the fee structure', example: 'Grade 10 Annual Fees 2024' })
  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @ApiProperty({ description: 'Class ID', example: 1 })
  @Column({ type: 'int', nullable: false })
  @Index()
  class_id: number;

  @ApiProperty({ 
    description: 'Fee components in JSON format',
    example: [{ name: 'Tuition', amount: 5000 }, { name: 'Library', amount: 500 }]
  })
  @Column({ type: 'jsonb', default: () => "'[]'" })
  components: any[];

  @ApiProperty({ description: 'Total fee amount', example: 10000.00 })
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  total_amount: number;

  @ApiProperty({ description: 'Frequency of payment', example: 'annual' })
  @Column({ type: 'varchar', length: 50, nullable: false })
  frequency: string;

  @ApiProperty({ description: 'Number of installments', example: 4 })
  @Column({ type: 'int', default: 1 })
  installments: number;

  @ApiProperty({ 
    description: 'Due dates for installments',
    example: [{ installment: 1, due_date: '2024-04-15', percentage: 25 }]
  })
  @Column({ type: 'jsonb', default: () => "'[]'" })
  due_dates: any[];

  @ApiProperty({ description: 'Late fee per day', example: 50.00 })
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  late_fee_per_day: number;

  @ApiProperty({ description: 'Whether the fee structure is active', example: true })
  @Column({ type: 'boolean', default: true })
  @Index()
  is_active: boolean;

  @ApiProperty({ description: 'Applies to new admissions', example: true })
  @Column({ type: 'boolean', default: true })
  applies_to_new_admissions: boolean;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn()
  created_at: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn()
  updated_at: Date;
}