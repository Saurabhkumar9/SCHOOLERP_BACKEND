
import { Injectable, NotFoundException, Logger, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { School } from '../entity/school.entity';
import { ClassEntity } from '../../class/entity/class.entity';
import { User } from '../../user/entities/user.entity';
import { CreateSchoolDto } from '../dto/create-school.dto';
import { UpdateSchoolDto } from '../dto/update-school.dto';
import { SchoolResponseDto } from '../dto/school-response.dto';
import { SchoolInitializationService } from './school-initialization.service';
// Add this import at the top (with other imports)
import { AcademicSessionService } from '../../academic/services/academic-session.service';

@Injectable()
export class SchoolService {
  private readonly logger = new Logger(SchoolService.name);

  constructor(
    @InjectRepository(School)
    private readonly schoolRepository: Repository<School>,
    @InjectRepository(ClassEntity)
    private readonly classRepository: Repository<ClassEntity>,
    private readonly schoolInitializationService: SchoolInitializationService,
    private readonly academicSessionService: AcademicSessionService,
  ) { }

  async createSchool(user: User, createSchoolDto: CreateSchoolDto): Promise<SchoolResponseDto> {
    try {
      // Check if user already has a school (optional - remove if allowing multiple schools)
      const existingSchools = await this.schoolRepository.count({
        where: { owner: { id: user.id } },
      });

      if (existingSchools > 0 && user.role !== 'Super Admin') {
        throw new BadRequestException('You already have a school. Upgrade your plan to create more schools.');
      }

      const schoolCode = this.generateSchoolCode(createSchoolDto.name);

      const school = this.schoolRepository.create({
        ...createSchoolDto,
        code: schoolCode,
        status: 'active',
        owner: user,
      });

      const savedSchool = await this.schoolRepository.save(school);

      // Create default classes for the new school
      await this.schoolInitializationService.createDefaultClasses(savedSchool);

      // NEW: Add this single line to create academic session
      await this.academicSessionService.createInitialSessionForSchool(savedSchool.id);



      return this.mapToResponseDto(savedSchool);
    } catch (error) {
      this.logger.error(`Failed to create school for user ${user.email}:`, error);
      throw error;
    }
  }


  async findSchoolWithClasses(id: string): Promise<{ school: SchoolResponseDto; classes: ClassEntity[] }> {
    const school = await this.schoolRepository.findOne({
      where: { id },
      relations: ['owner'],
    });

    if (!school) {
      throw new NotFoundException(`School with ID ${id} not found`);
    }

    const classes = await this.classRepository.find({
      where: { school: { id } },
      order: { displayOrder: 'ASC' },
    });

    return {
      school: this.mapToResponseDto(school),
      classes: classes,
    };
  }

  async getSchoolClasses(id: string): Promise<ClassEntity[]> {
    const school = await this.schoolRepository.findOne({ where: { id } });

    if (!school) {
      throw new NotFoundException(`School with ID ${id} not found`);
    }

    return await this.classRepository.find({
      where: { school: { id } },
      order: { displayOrder: 'ASC' },
    });
  }

  async addClassToSchool(schoolId: string, className: string, displayOrder?: number): Promise<ClassEntity> {
    return await this.schoolInitializationService.addClassToSchool(schoolId, className, displayOrder);
  }

  async updateSchool(id: string, updateSchoolDto: UpdateSchoolDto): Promise<SchoolResponseDto> {
    const school = await this.schoolRepository.findOne({ where: { id } });

    if (!school) {
      throw new NotFoundException(`School with ID ${id} not found`);
    }

    Object.assign(school, updateSchoolDto);
    const updatedSchool = await this.schoolRepository.save(school);

    return this.mapToResponseDto(updatedSchool);
  }

  async deleteSchool(id: string): Promise<void> {
    const result = await this.schoolRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`School with ID ${id} not found`);
    }
  }

  async getSchoolByCode(code: string): Promise<SchoolResponseDto> {
    const school = await this.schoolRepository.findOne({
      where: { code },
      relations: ['owner'],
    });

    if (!school) {
      throw new NotFoundException(`School with code ${code} not found`);
    }

    return this.mapToResponseDto(school);
  }

  // Add these methods to your SchoolService class

  async findSchoolsByUser(userId: string, status?: string): Promise<SchoolResponseDto[]> {
    try {
      const query = this.schoolRepository.createQueryBuilder('school')
        .leftJoinAndSelect('school.owner', 'owner')
        .where('owner.id = :userId', { userId });

      if (status) {
        query.andWhere('school.status = :status', { status });
      }

      const schools = await query.orderBy('school.createdAt', 'DESC').getMany();

      return schools.map(school => this.mapToResponseDto(school));
    } catch (error) {
      this.logger.error(`Failed to fetch schools for user ${userId}:`, error);
      throw error;
    }
  }

  async findSchoolById(id: string): Promise<SchoolResponseDto> {
    const school = await this.schoolRepository.findOne({
      where: { id },
      relations: ['owner'],
    });

    if (!school) {
      throw new NotFoundException(`School with ID ${id} not found`);
    }

    return this.mapToResponseDto(school);
  }

  // Optional: If you want to get all schools (for admin users)
  async findAllSchools(status?: string): Promise<SchoolResponseDto[]> {
    try {
      const query = this.schoolRepository.createQueryBuilder('school')
        .leftJoinAndSelect('school.owner', 'owner');

      if (status) {
        query.where('school.status = :status', { status });
      }

      const schools = await query.orderBy('school.createdAt', 'DESC').getMany();

      return schools.map(school => this.mapToResponseDto(school));
    } catch (error) {
      this.logger.error('Failed to fetch all schools:', error);
      throw error;
    }
  }

  // Optional: Get schools with pagination
  async findSchoolsWithPagination(
    page: number = 1,
    limit: number = 10,
    status?: string,
  ): Promise<{ data: SchoolResponseDto[]; total: number; page: number; limit: number }> {
    try {
      const query = this.schoolRepository.createQueryBuilder('school')
        .leftJoinAndSelect('school.owner', 'owner');

      if (status) {
        query.where('school.status = :status', { status });
      }

      const [schools, total] = await query
        .orderBy('school.createdAt', 'DESC')
        .skip((page - 1) * limit)
        .take(limit)
        .getManyAndCount();

      return {
        data: schools.map(school => this.mapToResponseDto(school)),
        total,
        page,
        limit,
      };
    } catch (error) {
      this.logger.error('Failed to fetch schools with pagination:', error);
      throw error;
    }
  }

  private generateSchoolCode(name: string): string {
    const prefix = name
      .replace(/[^a-zA-Z]/g, '')
      .substring(0, 3)
      .toUpperCase()
      .padEnd(3, 'X');

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const yearSuffix = new Date().getFullYear().toString().slice(-2);

    return `${prefix}${randomNum}${yearSuffix}`;
  }

  private mapToResponseDto(school: School): SchoolResponseDto {
    return {
      id: school.id,
      name: school.name,
      code: school.code,
      email: school.email,
      phone: school.phone,
      alternatePhone: school.alternatePhone,
      website: school.website,
      address: school.address,
      city: school.city,
      state: school.state,
      country: school.country,
      pincode: school.pincode,
      timezone: school.timezone,
      currency: school.currency,
      language: school.language,
      dateFormat: school.dateFormat,
      academicYearStartMonth: school.academicYearStartMonth,
      academicYearEndMonth: school.academicYearEndMonth,
      status: school.status,
      organizationType: school.organizationType,
      category: school.category,
      establishedYear: school.establishedYear,
      createdAt: school.createdAt,
      updatedAt: school.updatedAt,
      logoUrl: school.logoUrl,
      coverImageUrl: school.coverImageUrl,
    };
  }
}



