// src/class/dto/create-class.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, Min } from 'class-validator';

export class CreateClassDto {
  @ApiProperty({ example: 'Nursery', description: 'Class name' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 1, description: 'Display order for sorting' })
  @IsOptional()
  @IsNumber()
  @Min(1)
  displayOrder?: number;
}