import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, Like, FindOptionsWhere, ILike } from 'typeorm';
import { FeeStructure } from './entity/fee-structure.entity';
import { CreateFeeStructureDto } from './dto/create-fee-structure.dto';
import { UpdateFeeStructureDto } from './dto/update-fee-structure.dto';

@Injectable()
export class FeeStructuresRepository {
  constructor(
    @InjectRepository(FeeStructure)
    private readonly feeStructureRepository: Repository<FeeStructure>,
  ) {}

  async create(createFeeStructureDto: CreateFeeStructureDto): Promise<FeeStructure> {
    const feeStructure = this.feeStructureRepository.create({
      ...createFeeStructureDto,
    //   components: JSON.stringify(createFeeStructureDto.components),
    //   due_dates: JSON.stringify(createFeeStructureDto.due_dates),
    });
    
    return await this.feeStructureRepository.save(feeStructure);
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
    search?: string,
    school_id?: number,
    session_id?: number,
    class_id?: number,
    is_active?: boolean,
  ): Promise<{ data: FeeStructure[]; total: number }> {
    const skip = (page - 1) * limit;
    
    const where: FindOptionsWhere<FeeStructure> = {};
    
    if (school_id) where.school_id = school_id;
    if (session_id) where.session_id = session_id;
    if (class_id) where.class_id = class_id;
    if (is_active !== undefined) where.is_active = is_active;
    
    if (search) {
      where.name = ILike(`%${search}%`);
    }

    const [data, total] = await this.feeStructureRepository.findAndCount({
      where,
      order: { created_at: 'DESC' },
      skip,
      take: limit,
    });

    // Parse JSON fields
    const parsedData = data.map(item => ({
      ...item,
      components: typeof item.components === 'string' ? JSON.parse(item.components) : item.components,
      due_dates: typeof item.due_dates === 'string' ? JSON.parse(item.due_dates) : item.due_dates,
    }));

    return { data: parsedData, total };
  }

  async findOne(id: number): Promise<FeeStructure | null> {
    const feeStructure = await this.feeStructureRepository.findOne({ where: { id } });
    
    if (feeStructure) {
      // Parse JSON fields
      feeStructure.components = typeof feeStructure.components === 'string' 
        ? JSON.parse(feeStructure.components) 
        : feeStructure.components;
      
      feeStructure.due_dates = typeof feeStructure.due_dates === 'string' 
        ? JSON.parse(feeStructure.due_dates) 
        : feeStructure.due_dates;
    }
    
    return feeStructure;
  }

  async update(id: number, updateFeeStructureDto: UpdateFeeStructureDto): Promise<FeeStructure | null> {
    const updateData: any = { ...updateFeeStructureDto };
    
    // Stringify JSON fields if they exist
    if (updateFeeStructureDto.components) {
      updateData.components = JSON.stringify(updateFeeStructureDto.components);
    }
    
    if (updateFeeStructureDto.due_dates) {
      updateData.due_dates = JSON.stringify(updateFeeStructureDto.due_dates);
    }
    
    await this.feeStructureRepository.update(id, updateData);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.feeStructureRepository.delete(id);
  }

  async softDelete(id: number): Promise<void> {
    await this.feeStructureRepository.update(id, { is_active: false });
  }

  async findByFilter(filter: Partial<FeeStructure>): Promise<FeeStructure[]> {
    const feeStructures = await this.feeStructureRepository.find({ where: filter });
    
    // Parse JSON fields for all results
    return feeStructures.map(item => ({
      ...item,
      components: typeof item.components === 'string' ? JSON.parse(item.components) : item.components,
      due_dates: typeof item.due_dates === 'string' ? JSON.parse(item.due_dates) : item.due_dates,
    }));
  }

  async findByIds(ids: number[]): Promise<FeeStructure[]> {
    const feeStructures = await this.feeStructureRepository.findByIds(ids);
    
    // Parse JSON fields for all results
    return feeStructures.map(item => ({
      ...item,
      components: typeof item.components === 'string' ? JSON.parse(item.components) : item.components,
      due_dates: typeof item.due_dates === 'string' ? JSON.parse(item.due_dates) : item.due_dates,
    }));
  }

  async toggleStatus(id: number): Promise<FeeStructure | null> {
    const feeStructure = await this.findOne(id);
    if (!feeStructure) return null;
    
    await this.feeStructureRepository.update(id, { 
      is_active: !feeStructure.is_active 
    });
    
    return this.findOne(id);
  }

  async existsByClassAndSession(
    class_id: number, 
    session_id: number, 
    excludeId?: number
  ): Promise<boolean> {
    const where: FindOptionsWhere<FeeStructure> = {
      class_id,
      session_id,
    };
    
    if (excludeId) {
      where.id = excludeId as any;
    }
    
    const count = await this.feeStructureRepository.count({ where });
    return count > 0;
  }
}