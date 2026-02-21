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
  Req,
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
  @ApiOperation({ summary: 'Create a new teacher' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Teacher created successfully',
    type: TeacherResponseDto
  })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: 'Invalid input data' })
  @ApiResponse({ status: HttpStatus.CONFLICT, description: 'Teacher with this employee ID, email, or phone already exists' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'School not found' })
  @ApiBody({ type: CreateTeacherDto })
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createTeacherDto: CreateTeacherDto, @Req() req) {
    // You can also get school_id from the logged-in user
    // const userSchoolId = req.user.school_id;
    return this.teacherService.create(createTeacherDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all teachers for logged-in user\'s school' })
  @ApiQuery({ name: 'page', required: false, description: 'Page number (default: 1)' })
  @ApiQuery({ name: 'limit', required: false, description: 'Items per page (default: 10)' })
  @ApiQuery({ name: 'search', required: false, description: 'Search by name, email, or employee ID' })
  @ApiQuery({ name: 'status', required: false, description: 'Filter by status', enum: ['active', 'inactive', 'suspended', 'resigned'] })
  @ApiQuery({ name: 'gender', required: false, description: 'Filter by gender', enum: ['male', 'female', 'other'] })
  @ApiResponse({ status: HttpStatus.OK, description: 'Teachers retrieved successfully' })
  findAll(
    @Req() req,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('search') search?: string,
    @Query('status') status?: string,
    @Query('gender') gender?: string,
  ) {
    // Get school_id from the logged-in user
    const schoolId = req.user.school_id;
    
    return this.teacherService.findAll(schoolId, {
      page: +page,
      limit: +limit,
      search,
      status,
      gender
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get teacher by ID' })
  @ApiParam({ name: 'id', description: 'Teacher ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Teacher retrieved successfully', type: TeacherResponseDto })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Teacher not found' })
  findOne(
    @Param('id') id: string,
    @Req() req,
  ) {
    // Get school_id from the logged-in user
    const schoolId = req.user.school_id;
    
    return this.teacherService.findOne(id, schoolId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update teacher' })
  @ApiParam({ name: 'id', description: 'Teacher ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Teacher updated successfully', type: TeacherResponseDto })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Teacher not found' })
  @ApiResponse({ status: HttpStatus.CONFLICT, description: 'Teacher with this employee ID, email, or phone already exists' })
  @ApiBody({ type: UpdateTeacherDto })
  update(
    @Param('id') id: string,
    @Body() updateTeacherDto: UpdateTeacherDto,
    @Req() req,
  ) {
    // You can also add school_id to the DTO if needed
    return this.teacherService.update(id, updateTeacherDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete teacher' })
  @ApiParam({ name: 'id', description: 'Teacher ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Teacher deleted successfully' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Teacher not found' })
  @HttpCode(HttpStatus.OK)
  remove(
    @Param('id') id: string,
    @Req() req,
  ) {
    // Get school_id from the logged-in user
    const schoolId = req.user.school_id;
    
    return this.teacherService.remove(id, schoolId);
  }

  @Post(':id/status')
  @ApiOperation({ summary: 'Update teacher status' })
  @ApiParam({ name: 'id', description: 'Teacher ID' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        status: {
          type: 'string',
          enum: ['active', 'inactive', 'suspended', 'resigned'],
          example: 'active'
        }
      }
    }
  })
  @ApiResponse({ status: HttpStatus.OK, description: 'Teacher status updated successfully', type: TeacherResponseDto })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Teacher not found' })
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: string,
    @Req() req,
  ) {
    // Get school_id from the logged-in user
    const schoolId = req.user.school_id;
    
    return this.teacherService.updateStatus(id, schoolId, status);
  }
}