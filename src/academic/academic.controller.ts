// src/academic/controllers/academic-session.controller.ts
import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Body, 
  Param, 
  Query, 
  UseGuards,
  HttpCode,
  HttpStatus 
} from '@nestjs/common';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiParam, 
  ApiQuery, 
  ApiBearerAuth,
  ApiBody,
  ApiOkResponse,
  ApiCreatedResponse,
  ApiNoContentResponse
} from '@nestjs/swagger';
import { AcademicSessionService } from '../academic/services/academic-session.service';
import { CreateSessionDto } from '../academic/dto/create-session.dto';
import { SessionResponseDto } from '../academic/dto/session-response.dto';
import { CreateSessionResponseDto, UpcomingSessionsQueryDto } from '../academic/services/academic-session.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';


@ApiTags('Academic Sessions')
@ApiBearerAuth('access-token') 
@UseGuards(JwtAuthGuard)
@Controller('academic-sessions')

export class AcademicSessionController {
  constructor(
    private readonly academicSessionService: AcademicSessionService,
  ) {}

  @Get('school/:schoolId')
//   @Roles('admin', 'super_admin', 'school_admin', 'teacher', 'student', 'parent')
  @ApiOperation({ 
    summary: 'Get all academic sessions for a school',
    description: 'Retrieve all academic sessions for a specific school, ordered by start date (latest first).'
  })
  @ApiParam({ 
    name: 'schoolId', 
    required: true, 
    description: 'School ID (UUID format)',
    example: '123e4567-e89b-12d3-a456-426614174000' 
  })
  @ApiOkResponse({ 
    description: 'List of academic sessions retrieved successfully',
    type: [SessionResponseDto]
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'School not found' 
  })
  @ApiResponse({ 
    status: HttpStatus.UNAUTHORIZED, 
    description: 'Unauthorized - Invalid or missing JWT token' 
  })
  async getSessionsBySchool(
    @Param('schoolId') schoolId: string
  ): Promise<SessionResponseDto[]> {
    return await this.academicSessionService.getSessionsBySchool(schoolId);
  }

  @Get('school/:schoolId/current')
//   @Roles('admin', 'super_admin', 'school_admin', 'teacher', 'student', 'parent')
  @ApiOperation({ 
    summary: 'Get current academic session for a school',
    description: 'Retrieve the current academic session for a specific school based on current date.'
  })
  @ApiParam({ 
    name: 'schoolId', 
    required: true, 
    description: 'School ID (UUID format)',
    example: '123e4567-e89b-12d3-a456-426614174000' 
  })
  @ApiOkResponse({ 
    description: 'Current session found',
    type: SessionResponseDto
  })
  @ApiResponse({ 
    status: HttpStatus.NO_CONTENT, 
    description: 'No current session found for this school' 
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'School not found' 
  })
  async getCurrentSession(
    @Param('schoolId') schoolId: string
  ): Promise<SessionResponseDto | null> {
    return await this.academicSessionService.getCurrentSession(schoolId);
  }

  @Post('school/:schoolId/create-next')
//   @Roles('admin', 'super_admin', 'school_admin')
  @ApiOperation({ 
    summary: 'Create next academic session',
    description: 'Manually create the next academic session for a school. This is usually done automatically each year but can be triggered manually.'
  })
  @ApiParam({ 
    name: 'schoolId', 
    required: true, 
    description: 'School ID (UUID format)',
    example: '123e4567-e89b-12d3-a456-426614174000' 
  })
  @ApiCreatedResponse({ 
    description: 'Next academic session created successfully',
    type: CreateSessionResponseDto
  })
  @ApiResponse({ 
    status: HttpStatus.BAD_REQUEST, 
    description: 'Session already exists or validation failed' 
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'School not found' 
  })
  @ApiResponse({ 
    status: HttpStatus.FORBIDDEN, 
    description: 'Insufficient permissions - Requires admin or school_admin role' 
  })
  async createNextSession(
    @Param('schoolId') schoolId: string
  ): Promise<CreateSessionResponseDto> {
    const session = await this.academicSessionService.autoCreateNextSession(schoolId);
    await this.academicSessionService.updateCurrentSession(schoolId);
    
    return {
      id: session.id,
      name: session.name,
      code: session.code,
      startDate: session.startDate,
      endDate: session.endDate,
      message: `Academic session ${session.name} created successfully`
    };
  }

  @Post('school/:schoolId/manual')
//   @Roles('admin', 'super_admin', 'school_admin')
  @ApiOperation({ 
    summary: 'Create academic session manually',
    description: 'Create a custom academic session with specific dates and configuration.'
  })
  @ApiParam({ 
    name: 'schoolId', 
    required: true, 
    description: 'School ID (UUID format)',
    example: '123e4567-e89b-12d3-a456-426614174000' 
  })
  @ApiBody({
    type: CreateSessionDto,
    description: 'Academic session creation data',
    examples: {
      example1: {
        summary: 'Standard academic year',
        value: {
          name: '2024-25',
          code: 'S2024',
          startDate: '2024-04-01',
          endDate: '2025-03-31',
          isCurrent: false,
          status: 'active'
        }
      }
    }
  })
  @ApiCreatedResponse({ 
    description: 'Academic session created successfully',
    type: SessionResponseDto
  })
  @ApiResponse({ 
    status: HttpStatus.BAD_REQUEST, 
    description: 'Invalid data or session already exists' 
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'School not found' 
  })
  async createSessionManually(
    @Param('schoolId') schoolId: string,
    @Body() createSessionDto: CreateSessionDto
  ): Promise<SessionResponseDto> {
    return await this.academicSessionService.createSessionManually(schoolId, createSessionDto);
  }

  @Post('school/:schoolId/update-current')
  @HttpCode(HttpStatus.OK)
//   @Roles('admin', 'super_admin', 'school_admin')
  @ApiOperation({ 
    summary: 'Update current session flag',
    description: 'Manually update the current session flag for all sessions in a school based on current date.'
  })
  @ApiParam({ 
    name: 'schoolId', 
    required: true, 
    description: 'School ID (UUID format)',
    example: '123e4567-e89b-12d3-a456-426614174000' 
  })
  @ApiOkResponse({ 
    description: 'Current session updated successfully' 
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'School not found' 
  })
  async updateCurrentSession(
    @Param('schoolId') schoolId: string
  ): Promise<{ message: string }> {
    await this.academicSessionService.updateCurrentSession(schoolId);
    return { message: 'Current session updated successfully' };
  }

  @Get(':id')
//   @Roles('admin', 'super_admin', 'school_admin', 'teacher')
  @ApiOperation({ 
    summary: 'Get academic session by ID',
    description: 'Retrieve detailed information about a specific academic session.'
  })
  @ApiParam({ 
    name: 'id', 
    required: true, 
    description: 'Session ID (UUID format)',
    example: '123e4567-e89b-12d3-a456-426614174002' 
  })
  @ApiOkResponse({ 
    description: 'Session details retrieved successfully',
    type: SessionResponseDto
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'Academic session not found' 
  })
  async getSessionById(@Param('id') id: string): Promise<SessionResponseDto> {
    return await this.academicSessionService.getSessionById(id);
  }

  @Get('school/:schoolId/upcoming')
//   @Roles('admin', 'super_admin', 'school_admin', 'teacher')
  @ApiOperation({ 
    summary: 'Get upcoming academic sessions',
    description: 'Retrieve upcoming academic sessions (starting after today) for a school.'
  })
  @ApiParam({ 
    name: 'schoolId', 
    required: true, 
    description: 'School ID (UUID format)',
    example: '123e4567-e89b-12d3-a456-426614174000' 
  })
  @ApiQuery({ 
    name: 'limit', 
    required: false, 
    type: Number,
    description: 'Number of upcoming sessions to retrieve',
    example: 5 
  })
  @ApiOkResponse({ 
    description: 'Upcoming sessions retrieved successfully',
    type: [SessionResponseDto]
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'School not found' 
  })
  async getUpcomingSessions(
    @Param('schoolId') schoolId: string,
    @Query() query: UpcomingSessionsQueryDto
  ): Promise<SessionResponseDto[]> {
    return await this.academicSessionService.getUpcomingSessions(schoolId, query.limit);
  }

  @Get('school/:schoolId/past')
//   @Roles('admin', 'super_admin', 'school_admin', 'teacher')
  @ApiOperation({ 
    summary: 'Get past academic sessions',
    description: 'Retrieve past academic sessions (ended before today) for a school.'
  })
  @ApiParam({ 
    name: 'schoolId', 
    required: true, 
    description: 'School ID (UUID format)',
    example: '123e4567-e89b-12d3-a456-426614174000' 
  })
  @ApiQuery({ 
    name: 'limit', 
    required: false, 
    type: Number,
    description: 'Number of past sessions to retrieve',
    example: 5 
  })
  @ApiOkResponse({ 
    description: 'Past sessions retrieved successfully',
    type: [SessionResponseDto]
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'School not found' 
  })
  async getPastSessions(
    @Param('schoolId') schoolId: string,
    @Query('limit') limit: number = 5
  ): Promise<SessionResponseDto[]> {
    return await this.academicSessionService.getPastSessions(schoolId, limit);
  }

  @Put(':id')
//   @Roles('admin', 'super_admin', 'school_admin')
  @ApiOperation({ 
    summary: 'Update academic session',
    description: 'Update an existing academic session. Can update session dates, name, code, status, etc.'
  })
  @ApiParam({ 
    name: 'id', 
    required: true, 
    description: 'Session ID (UUID format)',
    example: '123e4567-e89b-12d3-a456-426614174002' 
  })
  @ApiBody({
    type: CreateSessionDto,
    description: 'Academic session update data',
    required: false
  })
  @ApiOkResponse({ 
    description: 'Academic session updated successfully',
    type: SessionResponseDto
  })
  @ApiResponse({ 
    status: HttpStatus.BAD_REQUEST, 
    description: 'Invalid data or validation failed' 
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'Academic session not found' 
  })
  async updateSession(
    @Param('id') id: string,
    @Body() updateData: Partial<CreateSessionDto>
  ): Promise<SessionResponseDto> {
    return await this.academicSessionService.updateSession(id, updateData);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
//   @Roles('admin', 'super_admin')
  @ApiOperation({ 
    summary: 'Delete academic session',
    description: 'Permanently delete an academic session. Cannot delete current session.'
  })
  @ApiParam({ 
    name: 'id', 
    required: true, 
    description: 'Session ID (UUID format)',
    example: '123e4567-e89b-12d3-a456-426614174002' 
  })
  @ApiNoContentResponse({ 
    description: 'Academic session deleted successfully' 
  })
  @ApiResponse({ 
    status: HttpStatus.BAD_REQUEST, 
    description: 'Cannot delete current session' 
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'Academic session not found' 
  })
  @ApiResponse({ 
    status: HttpStatus.FORBIDDEN, 
    description: 'Insufficient permissions - Requires admin or super_admin role' 
  })
  async deleteSession(@Param('id') id: string): Promise<void> {
    return await this.academicSessionService.deleteSession(id);
  }

  @Get('school/:schoolId/active')
//   @Roles('admin', 'super_admin', 'school_admin', 'teacher', 'student', 'parent')
  @ApiOperation({ 
    summary: 'Get active academic sessions',
    description: 'Retrieve all active academic sessions for a school (sessions that are currently running or upcoming).'
  })
  @ApiParam({ 
    name: 'schoolId', 
    required: true, 
    description: 'School ID (UUID format)',
    example: '123e4567-e89b-12d3-a456-426614174000' 
  })
  @ApiOkResponse({ 
    description: 'Active sessions retrieved successfully',
    type: [SessionResponseDto]
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'School not found' 
  })
  async getActiveSessions(
    @Param('schoolId') schoolId: string
  ): Promise<SessionResponseDto[]> {
    const currentDate = new Date();
    
    const sessions = await this.academicSessionService.getSessionsBySchool(schoolId);
    
    return sessions.filter(session => 
      session.status === 'active' && 
      session.endDate >= currentDate
    );
  }
}