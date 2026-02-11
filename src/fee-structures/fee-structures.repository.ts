import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere, ILike, DataSource, In } from 'typeorm';
import { FeeStructure } from './entity/fee-structure.entity';
import { CreateFeeStructureDto } from './dto/create-fee-structure.dto';
import { UpdateFeeStructureDto } from './dto/update-fee-structure.dto';
import { School } from '../school/entity/school.entity';
import { AcademicSession } from '../academic/entity/academic-session.entity';
import { ClassEntity } from '../class/entity/class.entity';

@Injectable()
export class FeeStructuresRepository {
  constructor(
    @InjectRepository(FeeStructure)
    private readonly feeStructureRepository: Repository<FeeStructure>,
    private dataSource: DataSource,
  ) {}

  async create(createFeeStructureDto: CreateFeeStructureDto): Promise<FeeStructure> {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Validate foreign key relationships
      await this.validateRelationships({
        school_id: createFeeStructureDto.school_id,
        session_id: createFeeStructureDto.session_id,
        class_id: createFeeStructureDto.class_id,
      });

      const feeStructure = this.feeStructureRepository.create({
        ...createFeeStructureDto,
        components: createFeeStructureDto.components,
        due_dates: createFeeStructureDto.due_dates,
      });

      const savedFeeStructure = await queryRunner.manager.save(feeStructure);
      await queryRunner.commitTransaction();

      const result = await this.findOneWithRelations(savedFeeStructure.id);
      if (!result) {
        throw new NotFoundException(`Fee structure with ID ${savedFeeStructure.id} not found`);
      }
      return result;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
    search?: string,
    school_id?: string,
    session_id?: string,
    class_id?: string,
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
      relations: ['school', 'academic_session', 'class'],
      order: { created_at: 'DESC' },
      skip,
      take: limit,
    });

    return { data, total };
  }

  async findOne(id: string): Promise<FeeStructure | null> {
    return this.findOneWithRelations(id);
  }

  async findOneWithRelations(id: string): Promise<FeeStructure | null> {
    const feeStructure = await this.feeStructureRepository.findOne({
      where: { id },
      relations: ['school', 'academic_session', 'class'],
    });

    return feeStructure;
  }

  async update(id: string, updateFeeStructureDto: UpdateFeeStructureDto): Promise<FeeStructure | null> {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const existing = await this.findOneWithRelations(id);
      if (!existing) {
        throw new NotFoundException(`Fee structure with ID ${id} not found`);
      }

      // Validate foreign key relationships if they're being updated
      if (updateFeeStructureDto.school_id || updateFeeStructureDto.session_id || updateFeeStructureDto.class_id) {
        await this.validateRelationships({
          school_id: updateFeeStructureDto.school_id || existing.school_id,
          session_id: updateFeeStructureDto.session_id || existing.session_id,
          class_id: updateFeeStructureDto.class_id || existing.class_id,
        });
      }

      const updateData: any = { ...updateFeeStructureDto };

      await queryRunner.manager.update(FeeStructure, id, updateData);
      await queryRunner.commitTransaction();

      return await this.findOneWithRelations(id);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async softDelete(id: string): Promise<void> {
    await this.feeStructureRepository.update(id, { is_active: false });
  }

  async findByFilter(filter: Partial<FeeStructure>): Promise<FeeStructure[]> {
    return this.feeStructureRepository.find({
      where: filter,
      relations: ['school', 'academic_session', 'class'],
    });
  }

  async findByIds(ids: string[]): Promise<FeeStructure[]> {
    return this.feeStructureRepository.find({
      where: { id: In(ids) },
      relations: ['school', 'academic_session', 'class'],
    });
  }

  async toggleStatus(id: string): Promise<FeeStructure | null> {
    const feeStructure = await this.findOneWithRelations(id);
    if (!feeStructure) return null;

    await this.feeStructureRepository.update(id, {
      is_active: !feeStructure.is_active
    });

    return this.findOneWithRelations(id);
  }

  async existsByClassAndSession(
    class_id: string,
    session_id: string,
    excludeId?: string
  ): Promise<boolean> {
    const queryBuilder = this.feeStructureRepository
      .createQueryBuilder('fee')
      .where('fee.class_id = :class_id', { class_id })
      .andWhere('fee.session_id = :session_id', { session_id })
      .andWhere('fee.is_active = :is_active', { is_active: true });

    if (excludeId) {
      queryBuilder.andWhere('fee.id != :excludeId', { excludeId });
    }

    const count = await queryBuilder.getCount();
    return count > 0;
  }

  async validateRelationships(dto: {
    school_id: string;
    session_id: string;
    class_id: string;
  }): Promise<void> {
    const [school, academicSession, classEntity] = await Promise.all([
      this.dataSource.getRepository(School).findOne({ where: { id: dto.school_id } }),
      this.dataSource.getRepository(AcademicSession).findOne({
        where: { id: dto.session_id },
        relations: ['school']
      }),
      this.dataSource.getRepository(ClassEntity).findOne({
        where: { id: dto.class_id },
        relations: ['school']
      }),
    ]);

    if (!school) {
      throw new NotFoundException(`School with ID ${dto.school_id} not found`);
    }

    if (!academicSession) {
      throw new NotFoundException(`Academic session with ID ${dto.session_id} not found`);
    }

    if (academicSession.school && academicSession.school.id !== dto.school_id) {
      throw new NotFoundException(`Academic session ${dto.session_id} does not belong to school ${dto.school_id}`);
    }

    if (!classEntity) {
      throw new NotFoundException(`Class with ID ${dto.class_id} not found`);
    }

    if (classEntity.school && classEntity.school.id !== dto.school_id) {
      throw new NotFoundException(`Class ${dto.class_id} does not belong to school ${dto.school_id}`);
    }
  }

  async getFeeStructureWithDetails(id: string): Promise<FeeStructure | null> {
    return this.feeStructureRepository
      .createQueryBuilder('fee')
      .leftJoinAndSelect('fee.school', 'school')
      .leftJoinAndSelect('fee.academic_session', 'academic_session')
      .leftJoinAndSelect('fee.class', 'class')
      .where('fee.id = :id', { id })
      .getOne();
  }
}