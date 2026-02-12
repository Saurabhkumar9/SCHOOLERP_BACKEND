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
import { StudentService } from './student.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { StudentResponseDto } from './dto/student-response.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('students')
@ApiBearerAuth('access-token') 
@UseGuards(JwtAuthGuard)
@Controller('students')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new student',
    description: 'Creates a new student record under a specific school'
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Student created successfully',
    type: StudentResponseDto
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data'
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Student with this admission number, email, or phone already exists in the school'
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'School not found'
  })
  @ApiBody({ type: CreateStudentDto })
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createStudentDto: CreateStudentDto) {
    return this.studentService.create(createStudentDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all students',
    description: 'Retrieves all students with optional filtering'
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
    description: 'Search by name, admission number, or email',
    type: String,
    example: 'John'
  })
  @ApiQuery({
    name: 'class',
    required: false,
    description: 'Filter by current class',
    type: String,
    example: '6-A'
  })
  @ApiQuery({
    name: 'section',
    required: false,
    description: 'Filter by section',
    type: String,
    example: 'A'
  })
  @ApiQuery({
    name: 'status',
    required: false,
    description: 'Filter by status',
    enum: ['active', 'inactive', 'suspended', 'transferred', 'graduated', 'expelled'],
    example: 'active'
  })
  @ApiQuery({
    name: 'gender',
    required: false,
    description: 'Filter by gender',
    enum: ['male', 'female', 'other'],
    example: 'male'
  })
  @ApiQuery({
    name: 'is_alumni',
    required: false,
    description: 'Filter by alumni status',
    type: Boolean,
    example: false
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Students retrieved successfully',
    schema: {
      properties: {
        data: { type: 'array', items: { $ref: '#/components/schemas/StudentResponseDto' } },
        total: { type: 'number', example: 500 },
        page: { type: 'number', example: 1 },
        limit: { type: 'number', example: 10 },
        totalPages: { type: 'number', example: 50 }
      }
    }
  })
  findAll(
    @Query('school_id') schoolId: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('search') search?: string,
    @Query('class') className?: string,
    @Query('section') section?: string,
    @Query('status') status?: string,
    @Query('gender') gender?: string,
    @Query('is_alumni') isAlumni?: string,
  ) {
    return this.studentService.findAll(schoolId, {
      page: +page,
      limit: +limit,
      search,
      className,
      section,
      status,
      gender,
      isAlumni: isAlumni === 'true',
    });
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get student by ID',
    description: 'Retrieves a single student by their ID'
  })
  @ApiParam({
    name: 'id',
    description: 'Student ID',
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
    description: 'Student retrieved successfully',
    type: StudentResponseDto
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Student not found'
  })
  findOne(
    @Param('id') id: string,
    @Query('school_id') schoolId: string,
  ) {
    return this.studentService.findOne(id, schoolId);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update student',
    description: 'Updates an existing student record'
  })
  @ApiParam({
    name: 'id',
    description: 'Student ID',
    type: String,
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Student updated successfully',
    type: StudentResponseDto
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Student not found'
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data'
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Student with this admission number, email, or phone already exists'
  })
  @ApiBody({ type: UpdateStudentDto })
  update(
    @Param('id') id: string,
    @Body() updateStudentDto: UpdateStudentDto,
  ) {
    return this.studentService.update(id, updateStudentDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete student',
    description: 'Soft deletes a student record (marks as transferred)'
  })
  @ApiParam({
    name: 'id',
    description: 'Student ID',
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
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        leaving_reason: { type: 'string', example: 'Family relocated' },
        leaving_date: { type: 'string', format: 'date', example: '2024-12-20' }
      }
    }
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Student deleted successfully'
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Student not found'
  })
  @HttpCode(HttpStatus.OK)
  remove(
    @Param('id') id: string,
    @Query('school_id') schoolId: string,
    @Body('leaving_reason') leavingReason?: string,
    @Body('leaving_date') leavingDate?: Date,
  ) {
    return this.studentService.remove(id, schoolId, leavingReason, leavingDate);
  }

  @Post(':id/promote')
  @ApiOperation({
    summary: 'Promote student',
    description: 'Promotes a student to the next class'
  })
  @ApiParam({
    name: 'id',
    description: 'Student ID',
    type: String,
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        school_id: { type: 'string', format: 'uuid', example: '550e8400-e29b-41d4-a716-446655440000' },
        new_class: { type: 'string', example: '7-A' },
        new_section: { type: 'string', example: 'B' },
        new_roll_number: { type: 'string', example: '15' }
      },
      required: ['school_id', 'new_class']
    }
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Student promoted successfully',
    type: StudentResponseDto
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Student not found'
  })
  promote(
    @Param('id') id: string,
    @Body('school_id') schoolId: string,
    @Body('new_class') newClass: string,
    @Body('new_section') newSection?: string,
    @Body('new_roll_number') newRollNumber?: string,
  ) {
    return this.studentService.promote(id, schoolId, newClass, newSection, newRollNumber);
  }

  @Post(':id/graduate')
  @ApiOperation({
    summary: 'Graduate student',
    description: 'Marks a student as graduated/alumni'
  })
  @ApiParam({
    name: 'id',
    description: 'Student ID',
    type: String,
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        school_id: { type: 'string', format: 'uuid', example: '550e8400-e29b-41d4-a716-446655440000' },
        graduation_date: { type: 'string', format: 'date', example: '2024-12-20' }
      },
      required: ['school_id']
    }
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Student graduated successfully',
    type: StudentResponseDto
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Student not found'
  })
  graduate(
    @Param('id') id: string,
    @Body('school_id') schoolId: string,
    @Body('graduation_date') graduationDate?: Date,
  ) {
    return this.studentService.graduate(id, schoolId, graduationDate);
  }

  @Get('stats/summary')
  @ApiOperation({
    summary: 'Get student statistics',
    description: 'Retrieves student statistics for a school'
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
    description: 'Student statistics retrieved successfully',
    schema: {
      properties: {
        totalStudents: { type: 'number', example: 1500 },
        activeStudents: { type: 'number', example: 1450 },
        alumniCount: { type: 'number', example: 50 },
        genderDistribution: {
          type: 'object',
          example: { male: 750, female: 720, other: 30 }
        },
        classDistribution: {
          type: 'object',
          example: { '1-A': 50, '1-B': 48, '2-A': 52 }
        },
        ageDistribution: {
          type: 'object',
          example: { '6': 150, '7': 160, '8': 155 }
        },
        averageAge: { type: 'number', example: 12.5 }
      }
    }
  })
  getStats(@Query('school_id') schoolId: string) {
    return this.studentService.getStudentStats(schoolId);
  }

  @Get('class/:classId')
  @ApiOperation({
    summary: 'Get students by class',
    description: 'Retrieves all students in a specific class'
  })
  @ApiParam({
    name: 'classId',
    description: 'Class name (e.g., 6-A, 7-B)',
    type: String,
    example: '6-A'
  })
  @ApiQuery({
    name: 'school_id',
    required: true,
    description: 'School ID',
    type: String,
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @ApiQuery({
    name: 'section',
    required: false,
    description: 'Filter by section',
    type: String,
    example: 'A'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Students retrieved successfully',
    type: [StudentResponseDto]
  })
  getStudentsByClass(
    @Param('classId') classId: string,
    @Query('school_id') schoolId: string,
    @Query('section') section?: string,
  ) {
    return this.studentService.getStudentsByClass(schoolId, classId, section);
  }
}