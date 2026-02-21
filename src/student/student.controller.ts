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
  ParseUUIDPipe,
  BadRequestException,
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
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('students')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('students')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new student' })
  @ApiResponse({ 
    status: HttpStatus.CREATED, 
    description: 'Student created successfully' 
  })
  @ApiResponse({ 
    status: HttpStatus.BAD_REQUEST, 
    description: 'Invalid input data' 
  })
  @ApiResponse({ 
    status: HttpStatus.CONFLICT, 
    description: 'Student with this admission number, email, or phone already exists' 
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'School not found' 
  })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createStudentDto: CreateStudentDto, @Req() req) {
    try {
      createStudentDto.school_id = req.user.school_id;
      const result = await this.studentService.create(createStudentDto);
      return {
        success: true,
        message: 'Student created successfully',
        data: result
      };
    } catch (error) {
      throw error;
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get all students for logged-in user\'s school' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({ name: 'class', required: false, type: String })
  @ApiQuery({ name: 'section', required: false, type: String })
  @ApiQuery({ name: 'status', required: false, enum: ['active', 'inactive', 'suspended', 'transferred', 'graduated'] })
  @ApiQuery({ name: 'gender', required: false, enum: ['male', 'female', 'other'] })
  @ApiResponse({ status: HttpStatus.OK, description: 'Students retrieved successfully' })
  async findAll(
    @Req() req,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('search') search?: string,
    @Query('class') className?: string,
    @Query('section') section?: string,
    @Query('status') status?: string,
    @Query('gender') gender?: string,
  ) {
    try {
      const pageNum = parseInt(page);
      const limitNum = parseInt(limit);

      if (isNaN(pageNum) || pageNum < 1) {
        throw new BadRequestException('Page must be a positive number');
      }
      if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
        throw new BadRequestException('Limit must be between 1 and 100');
      }

      const schoolId = req.user.school_id;
      const result = await this.studentService.findAll(schoolId, {
        page: pageNum,
        limit: limitNum,
        search,
        className,
        section,
        status,
        gender,
      });

      return {
        success: true,
        message: 'Students retrieved successfully',
        ...result
      };
    } catch (error) {
      throw error;
    }
  }

  @Get('stats/summary')
  @ApiOperation({ summary: 'Get student statistics' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Statistics retrieved successfully' })
  async getStats(@Req() req) {
    try {
      const schoolId = req.user.school_id;
      const result = await this.studentService.getStudentStats(schoolId);
      return {
        success: true,
        message: 'Statistics retrieved successfully',
        data: result
      };
    } catch (error) {
      throw error;
    }
  }

  @Get('class/:classId')
  @ApiOperation({ summary: 'Get students by class' })
  @ApiParam({ name: 'classId', description: 'Class (e.g., 6)' })
  @ApiQuery({ name: 'section', required: false, type: String })
  @ApiResponse({ status: HttpStatus.OK, description: 'Students retrieved successfully' })
  async getStudentsByClass(
    @Param('classId') classId: string,
    @Query('section') section: string,
    @Req() req,
  ) {
    try {
      const schoolId = req.user.school_id;
      const result = await this.studentService.getStudentsByClass(schoolId, classId, section);
      return {
        success: true,
        message: 'Students retrieved successfully',
        data: result
      };
    } catch (error) {
      throw error;
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get student by ID' })
  @ApiParam({ name: 'id', description: 'Student ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Student retrieved successfully' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Student not found' })
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req,
  ) {
    try {
      const schoolId = req.user.school_id;
      const result = await this.studentService.findOne(id, schoolId);
      return {
        success: true,
        message: 'Student retrieved successfully',
        data: result
      };
    } catch (error) {
      throw error;
    }
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update student' })
  @ApiParam({ name: 'id', description: 'Student ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Student updated successfully' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Student not found' })
  @ApiResponse({ status: HttpStatus.CONFLICT, description: 'Student with this admission number, email, or phone already exists' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateStudentDto: UpdateStudentDto,
  ) {
    try {
      const result = await this.studentService.update(id, updateStudentDto);
      return {
        success: true,
        message: 'Student updated successfully',
        data: result
      };
    } catch (error) {
      throw error;
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete student (mark as transferred)' })
  @ApiParam({ name: 'id', description: 'Student ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Student deleted successfully' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Student not found' })
  @HttpCode(HttpStatus.OK)
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req,
  ) {
    try {
      const schoolId = req.user.school_id;
      const result = await this.studentService.remove(id, schoolId);
      return {
        success: true,
        message: result.message,
      };
    } catch (error) {
      throw error;
    }
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update student status' })
  @ApiParam({ name: 'id', description: 'Student ID' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        status: {
          type: 'string',
          enum: ['active', 'inactive', 'suspended', 'transferred', 'graduated'],
        }
      }
    }
  })
  @ApiResponse({ status: HttpStatus.OK, description: 'Student status updated successfully' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Student not found' })
  async updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body('status') status: string,
    @Req() req,
  ) {
    try {
      const schoolId = req.user.school_id;
      const result = await this.studentService.updateStatus(id, schoolId, status);
      return {
        success: true,
        message: 'Student status updated successfully',
        data: result
      };
    } catch (error) {
      throw error;
    }
  }
}