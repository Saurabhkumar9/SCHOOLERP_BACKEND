import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, Between, ILike } from 'typeorm';
import { Teacher } from './entities/teacher.entity';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { School } from '../school/entity/school.entity';

@Injectable()
export class TeacherService {
  constructor(
    @InjectRepository(Teacher)
    private teacherRepository: Repository<Teacher>,
    @InjectRepository(School)
    private schoolRepository: Repository<School>,
  ) {}

  async create(createTeacherDto: CreateTeacherDto) {
    // Verify school exists
    const school = await this.schoolRepository.findOne({
      where: { id: createTeacherDto.school_id }
    });

    if (!school) {
      throw new NotFoundException('School not found');
    }

    // Check for existing teacher with same employee_id in the school
    const existingEmployee = await this.teacherRepository.findOne({
      where: {
        school_id: createTeacherDto.school_id,
        employee_id: createTeacherDto.employee_id
      }
    });

    if (existingEmployee) {
      throw new ConflictException('Teacher with this employee ID already exists in the school');
    }

    // Check for existing email in the school
    const existingEmail = await this.teacherRepository.findOne({
      where: {
        school_id: createTeacherDto.school_id,
        email: createTeacherDto.email
      }
    });

    if (existingEmail) {
      throw new ConflictException('Teacher with this email already exists in the school');
    }

    // Check for existing phone in the school
    const existingPhone = await this.teacherRepository.findOne({
      where: {
        school_id: createTeacherDto.school_id,
        phone: createTeacherDto.phone
      }
    });

    if (existingPhone) {
      throw new ConflictException('Teacher with this phone number already exists in the school');
    }

    // Create teacher
    const teacher = this.teacherRepository.create({
      ...createTeacherDto,
      school_id: createTeacherDto.school_id,
    });

    const savedTeacher = await this.teacherRepository.save(teacher);
    
    // Return with school relation
    return this.findOne(savedTeacher._id, savedTeacher.school_id);
  }

  async findAll(
    schoolId: string,
    options: {
      page: number;
      limit: number;
      search?: string;
      department?: string;
      status?: string;
      gender?: string;
    }
  ) {
    const { page, limit, search, department, status, gender } = options;
    const skip = (page - 1) * limit;

    const whereConditions: any = { school_id: schoolId };

    if (search) {
      whereConditions['name'] = ILike(`%${search}%`);
    }

    if (department) {
      whereConditions['department'] = department;
    }

    if (status) {
      whereConditions['status'] = status;
    }

    if (gender) {
      whereConditions['gender'] = gender;
    }

    const [teachers, total] = await this.teacherRepository.findAndCount({
      where: whereConditions,
      relations: ['school'],
      skip,
      take: limit,
      order: { created_at: 'DESC' },
    });

    return {
      data: teachers,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string, schoolId: string) {
    const teacher = await this.teacherRepository.findOne({
      where: { _id: id, school_id: schoolId },
      relations: ['school'],
    });

    if (!teacher) {
      throw new NotFoundException('Teacher not found');
    }

    return teacher;
  }

  async update(id: string, updateTeacherDto: UpdateTeacherDto) {
    const teacher = await this.teacherRepository.findOne({
      where: { _id: id }
    });

    if (!teacher) {
      throw new NotFoundException('Teacher not found');
    }

    // Check for conflicts if employee_id, email, or phone is being updated
    if (updateTeacherDto.employee_id && updateTeacherDto.employee_id !== teacher.employee_id) {
      const existing = await this.teacherRepository.findOne({
        where: {
          school_id: teacher.school_id,
          employee_id: updateTeacherDto.employee_id
        }
      });
      if (existing) {
        throw new ConflictException('Teacher with this employee ID already exists in the school');
      }
    }

    if (updateTeacherDto.email && updateTeacherDto.email !== teacher.email) {
      const existing = await this.teacherRepository.findOne({
        where: {
          school_id: teacher.school_id,
          email: updateTeacherDto.email
        }
      });
      if (existing) {
        throw new ConflictException('Teacher with this email already exists in the school');
      }
    }

    if (updateTeacherDto.phone && updateTeacherDto.phone !== teacher.phone) {
      const existing = await this.teacherRepository.findOne({
        where: {
          school_id: teacher.school_id,
          phone: updateTeacherDto.phone
        }
      });
      if (existing) {
        throw new ConflictException('Teacher with this phone number already exists in the school');
      }
    }

    // Update teacher
    Object.assign(teacher, updateTeacherDto);
    await this.teacherRepository.save(teacher);

    return this.findOne(teacher._id, teacher.school_id);
  }

  async remove(id: string, schoolId: string) {
    const teacher = await this.findOne(id, schoolId);
    
    // Soft delete by updating status to 'resigned'
    teacher.status = 'resigned';
    await this.teacherRepository.save(teacher);

    return { message: 'Teacher deleted successfully' };
  }

  async updateStatus(id: string, schoolId: string, status: string) {
    const teacher = await this.findOne(id, schoolId);
    
    teacher.status = status;
    await this.teacherRepository.save(teacher);

    return this.findOne(id, schoolId);
  }

  async getTeacherStats(schoolId: string) {
    // Verify school exists
    const school = await this.schoolRepository.findOne({
      where: { id: schoolId }
    });

    if (!school) {
      throw new NotFoundException('School not found');
    }

    const [
      totalTeachers,
      activeTeachers,
      genderStats,
      departmentStats,
      avgExperience
    ] = await Promise.all([
      this.teacherRepository.count({ where: { school_id: schoolId } }),
      this.teacherRepository.count({ where: { school_id: schoolId, status: 'active' } }),
      this.teacherRepository
        .createQueryBuilder('teacher')
        .select('teacher.gender', 'gender')
        .addSelect('COUNT(*)', 'count')
        .where('teacher.school_id = :schoolId', { schoolId })
        .groupBy('teacher.gender')
        .getRawMany(),
      this.teacherRepository
        .createQueryBuilder('teacher')
        .select('teacher.department', 'department')
        .addSelect('COUNT(*)', 'count')
        .where('teacher.school_id = :schoolId', { schoolId })
        .andWhere('teacher.department IS NOT NULL')
        .groupBy('teacher.department')
        .getRawMany(),
      this.teacherRepository
        .createQueryBuilder('teacher')
        .select('AVG(teacher.experience_years)', 'avg')
        .where('teacher.school_id = :schoolId', { schoolId })
        .getRawOne(),
    ]);

    const genderDistribution = genderStats.reduce((acc, curr) => {
      acc[curr.gender] = parseInt(curr.count);
      return acc;
    }, {});

    const departmentDistribution = departmentStats.reduce((acc, curr) => {
      acc[curr.department] = parseInt(curr.count);
      return acc;
    }, {});

    return {
      totalTeachers,
      activeTeachers,
      inactiveTeachers: totalTeachers - activeTeachers,
      genderDistribution,
      departmentDistribution,
      averageExperience: parseFloat(avgExperience?.avg || 0).toFixed(1),
    };
  }
}