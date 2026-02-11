// src/academic/entity/academic-session.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn,OneToMany } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { School } from '../../school/entity/school.entity';
import { FeeStructure } from '../../fee-structures/entity/fee-structure.entity';
@Entity('academic_sessions')
export class AcademicSession {
  @ApiProperty({ description: 'Unique identifier for the academic session', example: '123e4567-e89b-12d3-a456-426614174002' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'School to which this session belongs' })
  @ManyToOne(() => School)
  @JoinColumn({ name: 'school_id' })
  school: School;

  @OneToMany(() => FeeStructure, feeStructure => feeStructure.academic_session)
  fee_structures: FeeStructure[];

  @ApiProperty({ description: 'School ID', example: '123e4567-e89b-12d3-a456-426614174000' })
  @Column({ name: 'school_id' })
  schoolId: string;

  @ApiProperty({ description: 'Name of the academic session', example: '2024-25' })
  @Column()
  name: string;

  @ApiProperty({ description: 'Unique code for the session', example: 'S2024' })
  @Column()
  code: string;

  @ApiProperty({ description: 'Start date of the session', example: '2024-04-01' })
  @Column({ type: 'date', name: 'start_date' })
  startDate: Date;

  @ApiProperty({ description: 'End date of the session', example: '2025-03-31' })
  @Column({ type: 'date', name: 'end_date' })
  endDate: Date;

  @ApiProperty({ description: 'Indicates if this is the current session', example: true })
  @Column({ name: 'is_current', default: false })
  isCurrent: boolean;

  @ApiPropertyOptional({ description: 'Term structure in JSON format', example: { terms: [{ name: 'Term 1', startDate: '2024-04-01', endDate: '2024-09-30' }] } })
  @Column({ type: 'json', name: 'term_structure', nullable: true })
  termStructure: any;

  @ApiPropertyOptional({ description: 'Holidays in JSON format', example: [{ name: 'Diwali', date: '2024-11-12', type: 'festival' }] })
  @Column({ type: 'json', nullable: true })
  holidays: any;

  @ApiProperty({ description: 'Session status', enum: ['active', 'inactive', 'completed'], example: 'active' })
  @Column({ default: 'active' })
  status: string;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}