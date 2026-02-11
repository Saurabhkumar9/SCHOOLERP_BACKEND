// src/school/school.controller.ts
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';

import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { SchoolService } from './services/school.service';
import { CreateSchoolDto } from './dto/create-school.dto';
import { UpdateSchoolDto } from './dto/update-school.dto';
import { SchoolResponseDto } from './dto/school-response.dto';
import { ClassEntity } from '../class/entity/class.entity';

@ApiTags('schools')
@ApiBearerAuth('access-token') 
@UseGuards(JwtAuthGuard)
@Controller('schools')

export class SchoolController {
  constructor(private readonly schoolService: SchoolService) {}

  // Create school + auto-create classes
  @Post()
  @ApiOperation({ summary: 'Create a new school (auto creates default classes)' })
  @ApiResponse({
    status: 201,
    description: 'School created successfully with default classes',
    type: SchoolResponseDto,
  })
  async createSchool(
    @Request() req,
    @Body() dto: CreateSchoolDto,
  ): Promise<SchoolResponseDto> {
    return this.schoolService.createSchool(req.user, dto);
  }

  // Get all schools for logged-in user
  @Get()
  @ApiOperation({ summary: 'Get all schools for current user' })
  @ApiQuery({
    name: 'status',
    required: false,
    description: 'Filter schools by status (active, inactive, pending)',
  })
  @ApiResponse({ 
    status: 200, 
    description: 'List of schools',
    type: [SchoolResponseDto] 
  })
  async getMySchools(
    @Request() req,
    @Query('status') status?: string,
  ): Promise<SchoolResponseDto[]> {
    // You'll need to add this method to SchoolService
    return this.schoolService.findSchoolsByUser(req.user.id, status);
  }

  // Get single school by ID
  @Get(':id')
  @ApiOperation({ summary: 'Get school by ID' })
  @ApiParam({ 
    name: 'id', 
    description: 'School ID',
    type: String 
  })
  @ApiResponse({ 
    status: 200, 
    description: 'School details',
    type: SchoolResponseDto 
  })
  @ApiResponse({ 
    status: 404, 
    description: 'School not found' 
  })
  async getSchoolById(
    @Param('id') id: string,
  ): Promise<SchoolResponseDto> {
    // You'll need to add this method to SchoolService
    return this.schoolService.findSchoolById(id);
  }

  // Get school with classes
  @Get(':id/with-classes')
  @ApiOperation({ summary: 'Get school details with all classes' })
  @ApiParam({ 
    name: 'id', 
    description: 'School ID',
    type: String 
  })
  @ApiResponse({ 
    status: 200, 
    description: 'School details with classes',
    schema: {
      type: 'object',
      properties: {
        school: { $ref: '#/components/schemas/SchoolResponseDto' },
        classes: { 
          type: 'array',
          items: { $ref: '#/components/schemas/ClassEntity' }
        }
      }
    }
  })
  async getSchoolWithClasses(
    @Param('id') id: string,
  ): Promise<{ school: SchoolResponseDto; classes: ClassEntity[] }> {
    return this.schoolService.findSchoolWithClasses(id);
  }

  // Get all classes of a school
  @Get(':id/classes')
  @ApiOperation({ summary: 'Get all classes of a school' })
  @ApiParam({ 
    name: 'id', 
    description: 'School ID',
    type: String 
  })
  @ApiResponse({ 
    status: 200, 
    description: 'List of classes',
    type: [ClassEntity] 
  })
  async getSchoolClasses(
    @Param('id') id: string,
  ): Promise<ClassEntity[]> {
    return this.schoolService.getSchoolClasses(id);
  }

  // Get school by code (public endpoint - consider removing auth if needed)
  @Get('code/:code')
  @ApiOperation({ summary: 'Get school by unique code' })
  @ApiParam({ 
    name: 'code', 
    description: 'School unique code',
    type: String 
  })
  @ApiResponse({ 
    status: 200, 
    description: 'School details',
    type: SchoolResponseDto 
  })
  @ApiResponse({ 
    status: 404, 
    description: 'School not found' 
  })
  async getSchoolByCode(
    @Param('code') code: string,
  ): Promise<SchoolResponseDto> {
    return this.schoolService.getSchoolByCode(code);
  }

  // Update school
  @Put(':id')
  @ApiOperation({ summary: 'Update school details' })
  @ApiParam({ 
    name: 'id', 
    description: 'School ID',
    type: String 
  })
  @ApiResponse({ 
    status: 200, 
    description: 'School updated successfully',
    type: SchoolResponseDto 
  })
  @ApiResponse({ 
    status: 404, 
    description: 'School not found' 
  })
  async updateSchool(
    @Param('id') id: string,
    @Body() dto: UpdateSchoolDto,
  ): Promise<SchoolResponseDto> {
    return this.schoolService.updateSchool(id, dto);
  }

  // Delete school
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a school' })
  @ApiParam({ 
    name: 'id', 
    description: 'School ID',
    type: String 
  })
  @ApiResponse({ 
    status: 204, 
    description: 'School deleted successfully' 
  })
  @ApiResponse({ 
    status: 404, 
    description: 'School not found' 
  })
  async deleteSchool(@Param('id') id: string): Promise<void> {
    return this.schoolService.deleteSchool(id);
  }
}