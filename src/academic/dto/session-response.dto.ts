// src/academic/dto/session-response.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SessionResponseDto {
  @ApiProperty({ description: 'Session ID', example: '123e4567-e89b-12d3-a456-426614174002' })
  id: string;

  @ApiProperty({ description: 'School ID', example: '123e4567-e89b-12d3-a456-426614174000' })
  schoolId: string;

  @ApiProperty({ description: 'Session name', example: '2024-25' })
  name: string;

  @ApiProperty({ description: 'Session code', example: 'S2024' })
  code: string;

  @ApiProperty({ description: 'Start date', example: '2024-04-01' })
  startDate: Date;

  @ApiProperty({ description: 'End date', example: '2025-03-31' })
  endDate: Date;

  @ApiProperty({ description: 'Is current session?', example: true })
  isCurrent: boolean;

  @ApiPropertyOptional({ description: 'Term structure' })
  termStructure: any;

  @ApiPropertyOptional({ description: 'Holidays list' })
  holidays: any;

  @ApiProperty({ description: 'Status', enum: ['active', 'inactive', 'completed'], example: 'active' })
  status: string;

  @ApiProperty({ description: 'Creation timestamp' })
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  updatedAt: Date;
}