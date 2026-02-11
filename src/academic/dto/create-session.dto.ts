// src/academic/dto/create-session.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsDate, IsBoolean, IsOptional, IsObject, IsIn } from 'class-validator';

export class CreateSessionDto {
  @ApiProperty({ description: 'Name of the academic session', example: '2024-25' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Unique session code', example: 'S2024' })
  @IsString()
  code: string;

  @ApiProperty({ description: 'Start date (YYYY-MM-DD)', example: '2024-04-01' })
  @IsDate()
  startDate: Date;

  @ApiProperty({ description: 'End date (YYYY-MM-DD)', example: '2025-03-31' })
  @IsDate()
  endDate: Date;

  @ApiPropertyOptional({ description: 'Is this the current session?', example: false })
  @IsOptional()
  @IsBoolean()
  isCurrent?: boolean;

  @ApiPropertyOptional({ 
    description: 'Term structure configuration', 
    example: { 
      terms: [
        { name: 'Term 1', startDate: '2024-04-01', endDate: '2024-09-30' },
        { name: 'Term 2', startDate: '2024-10-01', endDate: '2025-03-31' }
      ] 
    } 
  })
  @IsOptional()
  @IsObject()
  termStructure?: any;

  @ApiPropertyOptional({ 
    description: 'Holiday list', 
    example: [
      { name: 'Diwali', date: '2024-11-12', type: 'festival' },
      { name: 'Christmas', date: '2024-12-25', type: 'festival' }
    ] 
  })
  @IsOptional()
  @IsObject()
  holidays?: any;

  @ApiPropertyOptional({ 
    description: 'Session status', 
    enum: ['active', 'inactive', 'completed'], 
    default: 'active' 
  })
  @IsOptional()
  @IsString()
  @IsIn(['active', 'inactive', 'completed'])
  status?: string;
}