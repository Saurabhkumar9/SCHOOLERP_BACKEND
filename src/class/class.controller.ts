import { 
  Controller, 
  Get, 
  Param, 
  Query, 
  UseGuards, 
  Req,
  HttpStatus 
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
  ApiParam
} from '@nestjs/swagger';
import { ClassService } from './class.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('classes')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard)
@Controller('classes')
export class ClassController {
  constructor(private readonly classService: ClassService) {}

  @Get()
  @ApiOperation({ summary: 'Get all classes for logged-in user\'s school' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Classes fetched successfully',
    schema: {
      properties: {
        data: { 
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string', example: '550e8400-e29b-41d4-a716-446655440000' },
              name: { type: 'string', example: 'Class 10' },
              displayOrder: { type: 'number', example: 10 },
              school_id: { type: 'string', example: '550e8400-e29b-41d4-a716-446655440000' }
            }
          }
        },
        total: { type: 'number', example: 12 },
        message: { type: 'string', example: 'Classes fetched successfully' }
      }
    }
  })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Unauthorized' })
  async findAll(@Req() req) {
    const schoolId = req.user.school_id;
    return this.classService.findAllBySchool(schoolId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get class by ID' })
  @ApiParam({ name: 'id', description: 'Class ID', type: 'string' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Class fetched successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: '550e8400-e29b-41d4-a716-446655440000' },
        name: { type: 'string', example: 'Class 10' },
        displayOrder: { type: 'number', example: 10 },
        school_id: { type: 'string', example: '550e8400-e29b-41d4-a716-446655440000' },
        school: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            name: { type: 'string' }
          }
        }
      }
    }
  })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Class not found' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Unauthorized' })
  async findOne(@Param('id') id: string, @Req() req) {
    const schoolId = req.user.school_id;
    return this.classService.findOne(id, schoolId);
  }
}