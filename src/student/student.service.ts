import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike, In } from 'typeorm';
import { Student } from './entities/student.entity';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { School } from '../school/entity/school.entity';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
    @InjectRepository(School)
    private schoolRepository: Repository<School>,
  ) {}

  async create(createStudentDto: CreateStudentDto) {
    try {
      // Verify school exists
      const school = await this.schoolRepository.findOne({
        where: { id: createStudentDto.school_id }
      });

      if (!school) {
        throw new NotFoundException('School not found');
      }

      // Check for existing student with same admission number
      const existingAdmission = await this.studentRepository.findOne({
        where: {
          school_id: createStudentDto.school_id,
          admission_number: createStudentDto.admission_number
        }
      });

      if (existingAdmission) {
        throw new ConflictException('Student with this admission number already exists');
      }

      // Check for existing email if provided
      if (createStudentDto.email) {
        const existingEmail = await this.studentRepository.findOne({
          where: {
            school_id: createStudentDto.school_id,
            email: createStudentDto.email
          }
        });

        if (existingEmail) {
          throw new ConflictException('Student with this email already exists');
        }
      }

      // Check for existing phone if provided
      if (createStudentDto.phone) {
        const existingPhone = await this.studentRepository.findOne({
          where: {
            school_id: createStudentDto.school_id,
            phone: createStudentDto.phone
          }
        });

        if (existingPhone) {
          throw new ConflictException('Student with this phone number already exists');
        }
      }

      // Create student (password will be hashed by entity hook)
      const student = this.studentRepository.create(createStudentDto);
      const savedStudent = await this.studentRepository.save(student);

      return this.findOne(savedStudent.id, savedStudent.school_id);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ConflictException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to create student');
    }
  }

  async findAll(
    schoolId: string,
    options: {
      page: number;
      limit: number;
      search?: string;
      className?: string;
      section?: string;
      status?: string;
      gender?: string;
    }
  ) {
    try {
      const { page, limit, search, className, section, status, gender } = options;
      const skip = (page - 1) * limit;

      const whereConditions: any = { school_id: schoolId };

      if (search) {
        whereConditions['name'] = ILike(`%${search}%`);
      }

      if (className) {
        whereConditions['current_class'] = className;
      }

      if (section) {
        whereConditions['section'] = section;
      }

      if (status) {
        whereConditions['status'] = status;
      }

      if (gender) {
        whereConditions['gender'] = gender;
      }

      const [students, total] = await this.studentRepository.findAndCount({
        where: whereConditions,
        relations: ['school'],
        skip,
        take: limit,
        order: { 
          current_class: 'ASC', 
          section: 'ASC', 
          roll_number: 'ASC', 
          name: 'ASC' 
        },
      });

      // Remove passwords from response
      const studentsWithoutPassword = students.map(student => {
        const { password, ...result } = student;
        return result;
      });

      return {
        data: studentsWithoutPassword,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch students');
    }
  }

  async findOne(id: string, schoolId: string) {
    try {
      const student = await this.studentRepository.findOne({
        where: { id, school_id: schoolId },
        relations: ['school'],
      });

      if (!student) {
        throw new NotFoundException('Student not found');
      }

      // Remove password from response
      const { password, ...result } = student;
      return result;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to fetch student');
    }
  }

  async update(id: string, updateStudentDto: UpdateStudentDto) {
    try {
      const student = await this.studentRepository.findOne({
        where: { id }
      });

      if (!student) {
        throw new NotFoundException('Student not found');
      }

      // Check for conflicts if admission number is being updated
      if (updateStudentDto.admission_number && 
          updateStudentDto.admission_number !== student.admission_number) {
        const existing = await this.studentRepository.findOne({
          where: {
            school_id: student.school_id,
            admission_number: updateStudentDto.admission_number
          }
        });
        if (existing) {
          throw new ConflictException('Student with this admission number already exists');
        }
      }

      // Check for conflicts if email is being updated
      if (updateStudentDto.email && updateStudentDto.email !== student.email) {
        const existing = await this.studentRepository.findOne({
          where: {
            school_id: student.school_id,
            email: updateStudentDto.email
          }
        });
        if (existing) {
          throw new ConflictException('Student with this email already exists');
        }
      }

      // Check for conflicts if phone is being updated
      if (updateStudentDto.phone && updateStudentDto.phone !== student.phone) {
        const existing = await this.studentRepository.findOne({
          where: {
            school_id: student.school_id,
            phone: updateStudentDto.phone
          }
        });
        if (existing) {
          throw new ConflictException('Student with this phone number already exists');
        }
      }

      // Update student
      Object.assign(student, updateStudentDto);
      const updatedStudent = await this.studentRepository.save(student);

      return this.findOne(updatedStudent.id, updatedStudent.school_id);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ConflictException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to update student');
    }
  }

  async remove(id: string, schoolId: string) {
    try {
      const student = await this.findOne(id, schoolId);
      
      // Soft delete - mark as transferred
      await this.studentRepository.update(id, { status: 'transferred' });

      return { 
        success: true,
        message: 'Student marked as transferred successfully' 
      };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to delete student');
    }
  }

  async updateStatus(id: string, schoolId: string, status: string) {
    try {
      const validStatuses = ['active', 'inactive', 'suspended', 'transferred', 'graduated'];
      if (!validStatuses.includes(status)) {
        throw new BadRequestException('Invalid status value');
      }

      const student = await this.findOne(id, schoolId);
      
      await this.studentRepository.update(id, { status });

      return this.findOne(id, schoolId);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to update student status');
    }
  }

  async getStudentsByClass(schoolId: string, className: string, section?: string) {
    try {
      const whereConditions: any = {
        school_id: schoolId,
        current_class: className,
        status: 'active'
      };

      if (section) {
        whereConditions.section = section;
      }

      const students = await this.studentRepository.find({
        where: whereConditions,
        relations: ['school'],
        order: { roll_number: 'ASC', name: 'ASC' },
      });

      // Remove passwords from response
      return students.map(student => {
        const { password, ...result } = student;
        return result;
      });
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch students by class');
    }
  }

  async getStudentStats(schoolId: string) {
    try {
      const [
        totalStudents,
        activeStudents,
        genderStats,
        classStats,
      ] = await Promise.all([
        this.studentRepository.count({ where: { school_id: schoolId } }),
        this.studentRepository.count({ where: { school_id: schoolId, status: 'active' } }),
        this.studentRepository
          .createQueryBuilder('student')
          .select('student.gender', 'gender')
          .addSelect('COUNT(*)', 'count')
          .where('student.school_id = :schoolId', { schoolId })
          .groupBy('student.gender')
          .getRawMany(),
        this.studentRepository
          .createQueryBuilder('student')
          .select('student.current_class', 'class')
          .addSelect('COUNT(*)', 'count')
          .where('student.school_id = :schoolId', { schoolId })
          .groupBy('student.current_class')
          .orderBy('student.current_class', 'ASC')
          .getRawMany(),
      ]);

      const genderDistribution = genderStats.reduce((acc, curr) => {
        acc[curr.gender] = parseInt(curr.count);
        return acc;
      }, {});

      const classDistribution = classStats.reduce((acc, curr) => {
        acc[curr.class] = parseInt(curr.count);
        return acc;
      }, {});

      return {
        totalStudents,
        activeStudents,
        inactiveStudents: totalStudents - activeStudents,
        genderDistribution,
        classDistribution,
      };
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch student statistics');
    }
  }
}