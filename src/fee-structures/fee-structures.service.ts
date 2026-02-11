import { 
  Injectable, 
  NotFoundException, 
  BadRequestException,
  InternalServerErrorException
} from '@nestjs/common';
import { FeeStructuresRepository } from './fee-structures.repository';
import { CreateFeeStructureDto } from './dto/create-fee-structure.dto';
import { UpdateFeeStructureDto } from './dto/update-fee-structure.dto';
import { FeeStructureResponseDto } from './dto/fee-structure-response.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { PaginatedResponseDto } from '../common/dto/paginated-response.dto';
import { FeeStructure } from './entity/fee-structure.entity';

@Injectable()
export class FeeStructuresService {
  constructor(
    private readonly feeStructuresRepository: FeeStructuresRepository,
  ) {}

  private validateFeeStructure(createFeeStructureDto: CreateFeeStructureDto | UpdateFeeStructureDto): void {
    // Validate total amount matches sum of components
    if (createFeeStructureDto.components) {
      const componentsSum = createFeeStructureDto.components.reduce(
        (sum, component) => sum + component.amount, 0
      );
      
      if (Math.abs(componentsSum - createFeeStructureDto.total_amount!) > 0.01) {
        throw new BadRequestException(
          'Total amount must equal the sum of all fee components'
        );
      }
    }

    // Validate due dates percentages sum to 100
    if (createFeeStructureDto.due_dates) {
      const dueDatesSum = createFeeStructureDto.due_dates.reduce(
        (sum, dueDate) => sum + dueDate.percentage, 0
      );
      
      if (Math.abs(dueDatesSum - 100) > 0.01) {
        throw new BadRequestException(
          'Sum of all installment percentages must equal 100'
        );
      }

   
    }
  }

  async create(createFeeStructureDto: CreateFeeStructureDto): Promise<FeeStructureResponseDto> {
    try {
      this.validateFeeStructure(createFeeStructureDto);

      // Check if active fee structure already exists for this class and session
      const exists = await this.feeStructuresRepository.existsByClassAndSession(
        createFeeStructureDto.class_id,
        createFeeStructureDto.session_id
      );

      if (exists && createFeeStructureDto.is_active !== false) {
        throw new BadRequestException(
          'An active fee structure already exists for this class and session'
        );
      }

      const feeStructure = await this.feeStructuresRepository.create(createFeeStructureDto);
      return this.mapToResponseDto(feeStructure);
    } catch (error) {
      if (error instanceof BadRequestException || error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to create fee structure');
    }
  }

  async findAll(
    paginationDto: PaginationDto,
    school_id?: string,
    session_id?: string,
    class_id?: string,
    is_active?: boolean,
  ): Promise<PaginatedResponseDto<FeeStructureResponseDto>> {
    try {
      const { data, total } = await this.feeStructuresRepository.findAll(
        paginationDto.page || 1,
        paginationDto.limit || 10,
        paginationDto.search,
        school_id,
        session_id,
        class_id,
        is_active,
      );

      const totalPages = Math.ceil(total / (paginationDto.limit || 10));
      const hasNext = (paginationDto.page || 1) < totalPages;
      const hasPrevious = (paginationDto.page || 1) > 1;

      return {
        data: data.map(item => this.mapToResponseDto(item)),
        page: paginationDto.page || 1,
        limit: paginationDto.limit || 10,
        total,
        totalPages,
        hasNext,
        hasPrevious,
      };
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch fee structures');
    }
  }

  async findOne(id: string): Promise<FeeStructureResponseDto> {
    try {
      const feeStructure = await this.feeStructuresRepository.findOne(id);
      
      if (!feeStructure) {
        throw new NotFoundException(`Fee structure with ID ${id} not found`);
      }
      
      return this.mapToResponseDto(feeStructure);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to fetch fee structure');
    }
  }

  async update(id: string, updateFeeStructureDto: UpdateFeeStructureDto): Promise<FeeStructureResponseDto> {
    try {
      // Check if fee structure exists
      const existing = await this.feeStructuresRepository.findOne(id);
      if (!existing) {
        throw new NotFoundException(`Fee structure with ID ${id} not found`);
      }

      // Validate if updating
      if (updateFeeStructureDto.components || updateFeeStructureDto.total_amount) {
        this.validateFeeStructure({
          ...existing,
          ...updateFeeStructureDto,
          total_amount: updateFeeStructureDto.total_amount || existing.total_amount,
          components: updateFeeStructureDto.components || existing.components,
          due_dates: updateFeeStructureDto.due_dates || existing.due_dates,
          installments: updateFeeStructureDto.installments || existing.installments,
        } as any);
      }

      // Check for duplicate if class_id or session_id is being updated
      if ((updateFeeStructureDto.class_id || updateFeeStructureDto.session_id) && 
          updateFeeStructureDto.is_active !== false) {
        const classId = updateFeeStructureDto.class_id || existing.class_id;
        const sessionId = updateFeeStructureDto.session_id || existing.session_id;
        
        const exists = await this.feeStructuresRepository.existsByClassAndSession(
          classId,
          sessionId,
          id
        );

        if (exists) {
          throw new BadRequestException(
            'Another active fee structure already exists for this class and session'
          );
        }
      }

      const updated = await this.feeStructuresRepository.update(id, updateFeeStructureDto);
      if (!updated) {
        throw new NotFoundException(`Fee structure with ID ${id} not found`);
      }
      
      return this.mapToResponseDto(updated);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to update fee structure');
    }
  }

  async remove(id: string): Promise<void> {
    try {
      const exists = await this.feeStructuresRepository.findOne(id);
      if (!exists) {
        throw new NotFoundException(`Fee structure with ID ${id} not found`);
      }
      
      await this.feeStructuresRepository.softDelete(id);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to delete fee structure');
    }
  }

  async findByFilter(filter: Partial<FeeStructure>): Promise<FeeStructureResponseDto[]> {
    try {
      const feeStructures = await this.feeStructuresRepository.findByFilter(filter);
      return feeStructures.map(item => this.mapToResponseDto(item));
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch fee structures');
    }
  }

  async findByIds(ids: string[]): Promise<FeeStructureResponseDto[]> {
    try {
      const feeStructures = await this.feeStructuresRepository.findByIds(ids);
      return feeStructures.map(item => this.mapToResponseDto(item));
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch fee structures');
    }
  }

  async toggleStatus(id: string): Promise<FeeStructureResponseDto> {
    try {
      const feeStructure = await this.feeStructuresRepository.toggleStatus(id);
      if (!feeStructure) {
        throw new NotFoundException(`Fee structure with ID ${id} not found`);
      }
      
      return this.mapToResponseDto(feeStructure);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to toggle fee structure status');
    }
  }

  async getFeeStructureDetails(id: string): Promise<any> {
    try {
      const feeStructure = await this.feeStructuresRepository.getFeeStructureWithDetails(id);
      
      if (!feeStructure) {
        throw new NotFoundException(`Fee structure with ID ${id} not found`);
      }
      
      return {
        ...this.mapToResponseDto(feeStructure),
        school_details: feeStructure.school ? {
          id: feeStructure.school.id,
          name: feeStructure.school.name,
          code: feeStructure.school.code,
        } : null,
        session_details: feeStructure.academic_session ? {
          id: feeStructure.academic_session.id,
          name: feeStructure.academic_session.name,
          code: feeStructure.academic_session.code,
          // start_date: feeStructure.academic_session.start_date,
          // end_date: feeStructure.academic_session.end_date,
        } : null,
        class_details: feeStructure.class ? {
          id: feeStructure.class.id,
          name: feeStructure.class.name,
          // code: feeStructure.class.code,
          // grade_level: feeStructure.class.grade_level,
          // section: feeStructure.class.section,
        } : null,
      };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to fetch fee structure details');
    }
  }

  private mapToResponseDto(feeStructure: FeeStructure): FeeStructureResponseDto {
    return {
      id: feeStructure.id,
      school_id: feeStructure.school_id,
      session_id: feeStructure.session_id,
      name: feeStructure.name,
      class_id: feeStructure.class_id,
      components: feeStructure.components,
      total_amount: parseFloat(feeStructure.total_amount.toString()),
      frequency: feeStructure.frequency,
      installments: feeStructure.installments,
      due_dates: feeStructure.due_dates,
      late_fee_per_day: parseFloat(feeStructure.late_fee_per_day?.toString() || '0'),
      is_active: feeStructure.is_active,
      applies_to_new_admissions: feeStructure.applies_to_new_admissions,
      created_at: feeStructure.created_at,
      updated_at: feeStructure.updated_at,
    };
  }
}