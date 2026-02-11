import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  Query, 
  HttpStatus,
  DefaultValuePipe,
  UseGuards,
  ParseBoolPipe,
  ParseUUIDPipe
} from '@nestjs/common';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiParam, 
  ApiQuery, 
  ApiCreatedResponse,
  ApiOkResponse,
  ApiNoContentResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { FeeStructuresService } from './fee-structures.service';
import { CreateFeeStructureDto } from './dto/create-fee-structure.dto';
import { UpdateFeeStructureDto } from './dto/update-fee-structure.dto';
import { FeeStructureResponseDto } from './dto/fee-structure-response.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { PaginatedResponseDto } from '../common/dto/paginated-response.dto';

@ApiTags('Fee Structures')
@Controller('fee-structures')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard)
export class FeeStructuresController {
  constructor(private readonly feeStructuresService: FeeStructuresService) {}

  @Post()
  @ApiOperation({ 
    summary: 'Create a new fee structure',
    description: 'Creates a new fee structure with components and due dates.'
  })
  @ApiCreatedResponse({ 
    description: 'Fee structure created successfully',
    type: FeeStructureResponseDto 
  })
  @ApiResponse({ 
    status: HttpStatus.BAD_REQUEST, 
    description: 'Invalid input data or validation failed' 
  })
  async create(
    @Body() createFeeStructureDto: CreateFeeStructureDto
  ): Promise<FeeStructureResponseDto> {
    return this.feeStructuresService.create(createFeeStructureDto);
  }

  @Get()
  @ApiOperation({ 
    summary: 'Get all fee structures with pagination and filtering',
    description: 'Retrieves a paginated list of fee structures.'
  })
  @ApiOkResponse({ 
    description: 'List of fee structures retrieved successfully',
    type: PaginatedResponseDto<FeeStructureResponseDto>
  })
  @ApiQuery({ 
    name: 'page', 
    required: false, 
    type: Number, 
    description: 'Page number (default: 1)' 
  })
  @ApiQuery({ 
    name: 'limit', 
    required: false, 
    type: Number, 
    description: 'Items per page (default: 10, max: 100)' 
  })
  @ApiQuery({ 
    name: 'search', 
    required: false, 
    description: 'Search by fee structure name' 
  })
  @ApiQuery({ 
    name: 'school_id', 
    required: false, 
    type: String,
    description: 'Filter by school ID (UUID)' 
  })
  @ApiQuery({ 
    name: 'session_id', 
    required: false, 
    type: String,
    description: 'Filter by academic session ID (UUID)' 
  })
  @ApiQuery({ 
    name: 'class_id', 
    required: false, 
    type: String,
    description: 'Filter by class ID (UUID)' 
  })
  @ApiQuery({ 
    name: 'is_active', 
    required: false, 
    type: Boolean,
    description: 'Filter by active status' 
  })
  async findAll(
    @Query() paginationDto: PaginationDto,
    @Query('school_id', new DefaultValuePipe(undefined)) school_id?: string,
    @Query('session_id', new DefaultValuePipe(undefined)) session_id?: string,
    @Query('class_id', new DefaultValuePipe(undefined)) class_id?: string,
    // @Query('is_active', new DefaultValuePipe(undefined), ParseBoolPipe) is_active?: boolean,
  ): Promise<PaginatedResponseDto<FeeStructureResponseDto>> {
    return this.feeStructuresService.findAll(
      paginationDto,
      school_id,
      session_id,
      class_id,
      // is_active,
    );
  }

  @Get(':id')
  @ApiOperation({ 
    summary: 'Get a fee structure by ID',
    description: 'Retrieves a specific fee structure by its ID.'
  })
  @ApiParam({ 
    name: 'id', 
    description: 'Fee structure ID (UUID)',
    type: String,
    example: '123e4567-e89b-12d3-a456-426614174000'
  })
  @ApiOkResponse({ 
    description: 'Fee structure retrieved successfully',
    type: FeeStructureResponseDto 
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'Fee structure not found' 
  })
  async findOne(
    @Param('id', ParseUUIDPipe) id: string
  ): Promise<FeeStructureResponseDto> {
    return this.feeStructuresService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ 
    summary: 'Update a fee structure',
    description: 'Updates an existing fee structure.'
  })
  @ApiParam({ 
    name: 'id', 
    description: 'Fee structure ID (UUID)',
    type: String
  })
  @ApiOkResponse({ 
    description: 'Fee structure updated successfully',
    type: FeeStructureResponseDto 
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'Fee structure not found' 
  })
  @ApiResponse({ 
    status: HttpStatus.BAD_REQUEST, 
    description: 'Invalid update data' 
  })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateFeeStructureDto: UpdateFeeStructureDto
  ): Promise<FeeStructureResponseDto> {
    return this.feeStructuresService.update(id, updateFeeStructureDto);
  }

  @Delete(':id')
  @ApiOperation({ 
    summary: 'Delete a fee structure',
    description: 'Soft deletes a fee structure by setting is_active to false.'
  })
  @ApiParam({ 
    name: 'id', 
    description: 'Fee structure ID (UUID)',
    type: String
  })
  @ApiNoContentResponse({ 
    description: 'Fee structure deleted successfully' 
  })
  @ApiResponse({ 
    status: HttpStatus.NOT_FOUND, 
    description: 'Fee structure not found' 
  })
  async remove(
    @Param('id', ParseUUIDPipe) id: string
  ): Promise<void> {
    return this.feeStructuresService.remove(id);
  }

  @Get('school/:school_id')
  @ApiOperation({ 
    summary: 'Get fee structures by school',
    description: 'Retrieves all fee structures for a specific school.'
  })
  @ApiParam({ 
    name: 'school_id', 
    description: 'School ID (UUID)',
    type: String
  })
  @ApiQuery({ 
    name: 'session_id', 
    required: false, 
    type: String,
    description: 'Filter by academic session (UUID)' 
  })
  @ApiOkResponse({ 
    description: 'Fee structures retrieved successfully',
    type: [FeeStructureResponseDto]
  })
  async findBySchool(
    @Param('school_id', ParseUUIDPipe) school_id: string,
    @Query('session_id', new DefaultValuePipe(undefined), ParseUUIDPipe) session_id?: string,
  ): Promise<FeeStructureResponseDto[]> {
    const filter: any = { school_id };
    if (session_id) {
      filter.session_id = session_id;
    }
    
    return this.feeStructuresService.findByFilter(filter);
  }

  @Get('class/:class_id/active')
  @ApiOperation({ 
    summary: 'Get active fee structures for a class',
    description: 'Retrieves active fee structures for a specific class.'
  })
  @ApiParam({ 
    name: 'class_id', 
    description: 'Class ID (UUID)',
    type: String
  })
  @ApiQuery({ 
    name: 'session_id', 
    required: false, 
    type: String,
    description: 'Filter by academic session (UUID)' 
  })
  @ApiOkResponse({ 
    description: 'Active fee structures retrieved successfully',
    type: [FeeStructureResponseDto]
  })
  async findActiveByClass(
    @Param('class_id', ParseUUIDPipe) class_id: string,
    @Query('session_id', new DefaultValuePipe(undefined), ParseUUIDPipe) session_id?: string,
  ): Promise<FeeStructureResponseDto[]> {
    const filter: any = { 
      class_id, 
      is_active: true 
    };
    
    if (session_id) {
      filter.session_id = session_id;
    }
    
    return this.feeStructuresService.findByFilter(filter);
  }

  @Patch(':id/toggle-status')
  @ApiOperation({ 
    summary: 'Toggle fee structure active status',
    description: 'Toggles the is_active status of a fee structure.'
  })
  @ApiParam({ 
    name: 'id', 
    description: 'Fee structure ID (UUID)',
    type: String
  })
  @ApiOkResponse({ 
    description: 'Status toggled successfully',
    type: FeeStructureResponseDto 
  })
  async toggleStatus(
    @Param('id', ParseUUIDPipe) id: string
  ): Promise<FeeStructureResponseDto> {
    return this.feeStructuresService.toggleStatus(id);
  }

  @Get(':id/details')
  @ApiOperation({ 
    summary: 'Get fee structure with complete details',
    description: 'Retrieves a fee structure with all related details (school, session, class)'
  })
  @ApiParam({ 
    name: 'id', 
    description: 'Fee structure ID (UUID)',
    type: String
  })
  @ApiOkResponse({ 
    description: 'Fee structure details retrieved successfully'
  })
  async getFeeStructureDetails(
    @Param('id', ParseUUIDPipe) id: string
  ): Promise<any> {
    return this.feeStructuresService.getFeeStructureDetails(id);
  }
}