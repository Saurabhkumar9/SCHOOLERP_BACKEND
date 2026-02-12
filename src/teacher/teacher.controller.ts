import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';
import { TeacherService } from './teacher.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { TeacherResponseDto } from './dto/teacher-response.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('teachers')
@ApiBearerAuth('access-token') 
@UseGuards(JwtAuthGuard)
@Controller('teachers')
export class TeacherController {
  constructor(private readonly teacherService: TeacherService) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new teacher',
    description: 'Creates a new teacher record under a specific school'
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Teacher created successfully',
    type: TeacherResponseDto
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data'
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Teacher with this employee ID or email already exists in the school'
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'School not found'
  })
  @ApiBody({ type: CreateTeacherDto })
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createTeacherDto: CreateTeacherDto) {
    return this.teacherService.create(createTeacherDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all teachers',
    description: 'Retrieves all teachers with optional filtering'
  })
  @ApiQuery({
    name: 'school_id',
    required: true,
    description: 'Filter by school ID',
    type: String,
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Page number (default: 1)',
    type: Number,
    example: 1
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Items per page (default: 10)',
    type: Number,
    example: 10
  })
  @ApiQuery({
    name: 'search',
    required: false,
    description: 'Search by name, email, or employee ID',
    type: String,
    example: 'John'
  })
  @ApiQuery({
    name: 'department',
    required: false,
    description: 'Filter by department',
    type: String,
    example: 'Mathematics'
  })
  @ApiQuery({
    name: 'status',
    required: false,
    description: 'Filter by status',
    enum: ['active', 'inactive', 'suspended', 'resigned'],
    example: 'active'
  })
  @ApiQuery({
    name: 'gender',
    required: false,
    description: 'Filter by gender',
    enum: ['male', 'female', 'other'],
    example: 'male'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Teachers retrieved successfully',
    schema: {
      properties: {
        data: { type: 'array', items: { $ref: '#/components/schemas/TeacherResponseDto' } },
        total: { type: 'number', example: 100 },
        page: { type: 'number', example: 1 },
        limit: { type: 'number', example: 10 },
        totalPages: { type: 'number', example: 10 }
      }
    }
  })
  findAll(
    @Query('school_id') schoolId: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('search') search?: string,
    @Query('department') department?: string,
    @Query('status') status?: string,
    @Query('gender') gender?: string,
  ) {
    return this.teacherService.findAll(schoolId, {
      page: +page,
      limit: +limit,
      search,
      department,
      status,
      gender
    });
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get teacher by ID',
    description: 'Retrieves a single teacher by their ID'
  })
  @ApiParam({
    name: 'id',
    description: 'Teacher ID',
    type: String,
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiQuery({
    name: 'school_id',
    required: true,
    description: 'School ID for verification',
    type: String,
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Teacher retrieved successfully',
    type: TeacherResponseDto
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Teacher not found'
  })
  findOne(
    @Param('id') id: string,
    @Query('school_id') schoolId: string,
  ) {
    return this.teacherService.findOne(id, schoolId);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update teacher',
    description: 'Updates an existing teacher record'
  })
  @ApiParam({
    name: 'id',
    description: 'Teacher ID',
    type: String,
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Teacher updated successfully',
    type: TeacherResponseDto
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Teacher not found'
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data'
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Teacher with this employee ID or email already exists'
  })
  @ApiBody({ type: UpdateTeacherDto })
  update(
    @Param('id') id: string,
    @Body() updateTeacherDto: UpdateTeacherDto,
  ) {
    return this.teacherService.update(id, updateTeacherDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete teacher',
    description: 'Soft deletes a teacher record'
  })
  @ApiParam({
    name: 'id',
    description: 'Teacher ID',
    type: String,
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiQuery({
    name: 'school_id',
    required: true,
    description: 'School ID for verification',
    type: String,
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Teacher deleted successfully'
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Teacher not found'
  })
  @HttpCode(HttpStatus.OK)
  remove(
    @Param('id') id: string,
    @Query('school_id') schoolId: string,
  ) {
    return this.teacherService.remove(id, schoolId);
  }

  @Get('stats/summary')
  @ApiOperation({
    summary: 'Get teacher statistics',
    description: 'Retrieves teacher statistics for a school'
  })
  @ApiQuery({
    name: 'school_id',
    required: true,
    description: 'School ID',
    type: String,
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Teacher statistics retrieved successfully',
    schema: {
      properties: {
        totalTeachers: { type: 'number', example: 150 },
        activeTeachers: { type: 'number', example: 145 },
        inactiveTeachers: { type: 'number', example: 5 },
        genderDistribution: {
          type: 'object',
          example: { male: 80, female: 65, other: 5 }
        },
        departmentDistribution: {
          type: 'object',
          example: { Mathematics: 30, Science: 35, English: 25 }
        },
        averageExperience: { type: 'number', example: 8.5 }
      }
    }
  })
  getStats(@Query('school_id') schoolId: string) {
    return this.teacherService.getTeacherStats(schoolId);
  }

  @Post(':id/status')
  @ApiOperation({
    summary: 'Update teacher status',
    description: 'Updates the status of a teacher'
  })
  @ApiParam({
    name: 'id',
    description: 'Teacher ID',
    type: String,
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        status: {
          type: 'string',
          enum: ['active', 'inactive', 'suspended', 'resigned'],
          example: 'suspended'
        }
      }
    }
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Teacher status updated successfully',
    type: TeacherResponseDto
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Teacher not found'
  })
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: string,
    @Body('school_id') schoolId: string,
  ) {
    return this.teacherService.updateStatus(id, schoolId, status);
  }
}