import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike, Between } from 'typeorm';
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
    // Verify school exists
    const school = await this.schoolRepository.findOne({
      where: { id: createStudentDto.school_id }
    });

    if (!school) {
      throw new NotFoundException('School not found');
    }

    // Check for existing student with same admission number in the school
    const existingAdmission = await this.studentRepository.findOne({
      where: {
        school_id: createStudentDto.school_id,
        admission_number: createStudentDto.admission_number
      }
    });

    if (existingAdmission) {
      throw new ConflictException('Student with this admission number already exists in the school');
    }

    // Check for existing email in the school if provided
    if (createStudentDto.email) {
      const existingEmail = await this.studentRepository.findOne({
        where: {
          school_id: createStudentDto.school_id,
          email: createStudentDto.email
        }
      });

      if (existingEmail) {
        throw new ConflictException('Student with this email already exists in the school');
      }
    }

    // Check for existing phone in the school if provided
    if (createStudentDto.phone) {
      const existingPhone = await this.studentRepository.findOne({
        where: {
          school_id: createStudentDto.school_id,
          phone: createStudentDto.phone
        }
      });

      if (existingPhone) {
        throw new ConflictException('Student with this phone number already exists in the school');
      }
    }

    // Calculate age from date of birth if not provided
    if (!createStudentDto.age && createStudentDto.date_of_birth) {
      const birthDate = new Date(createStudentDto.date_of_birth);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      createStudentDto.age = age;
    }

    // Create student
    const student = this.studentRepository.create({
      ...createStudentDto,
      school_id: createStudentDto.school_id,
    });

    const savedStudent = await this.studentRepository.save(student);
    
    // Return with school relation
    return this.findOne(savedStudent._id, savedStudent.school_id);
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
      isAlumni?: boolean;
    }
  ) {
    const { page, limit, search, className, section, status, gender, isAlumni } = options;
    const skip = (page - 1) * limit;

    const whereConditions: any = { 
      school_id: schoolId,
      is_alumni: isAlumni ?? false 
    };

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
      order: { current_class: 'ASC', roll_number: 'ASC', name: 'ASC' },
    });

    return {
      data: students,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string, schoolId: string) {
    const student = await this.studentRepository.findOne({
      where: { _id: id, school_id: schoolId },
      relations: ['school'],
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    return student;
  }

  async update(id: string, updateStudentDto: UpdateStudentDto) {
    const student = await this.studentRepository.findOne({
      where: { _id: id }
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    // Check for conflicts if admission number is being updated
    if (updateStudentDto.admission_number && updateStudentDto.admission_number !== student.admission_number) {
      const existing = await this.studentRepository.findOne({
        where: {
          school_id: student.school_id,
          admission_number: updateStudentDto.admission_number
        }
      });
      if (existing) {
        throw new ConflictException('Student with this admission number already exists in the school');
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
        throw new ConflictException('Student with this email already exists in the school');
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
        throw new ConflictException('Student with this phone number already exists in the school');
      }
    }

    // Recalculate age if date of birth is updated
    if (updateStudentDto.date_of_birth) {
      const birthDate = new Date(updateStudentDto.date_of_birth);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      updateStudentDto.age = age;
    }

    // Update student
    Object.assign(student, updateStudentDto);
    await this.studentRepository.save(student);

    return this.findOne(student._id, student.school_id);
  }

  async remove(id: string, schoolId: string, leavingReason?: string, leavingDate?: Date) {
    const student = await this.findOne(id, schoolId);
    
    // Soft delete - mark as transferred
    student.status = 'transferred';
    student.is_alumni = false;
    student.leaving_reason = leavingReason || 'Transferred to another school';
    student.leaving_date = leavingDate || new Date();
    
    await this.studentRepository.save(student);

    return { 
      message: 'Student marked as transferred successfully',
      student 
    };
  }

  async promote(id: string, schoolId: string, newClass: string, newSection?: string, newRollNumber?: string) {
    const student = await this.findOne(id, schoolId);
    
    // Update student with new class details
    student.current_class = newClass;
    if (newSection) student.section = newSection;
    if (newRollNumber) student.roll_number = newRollNumber;
    student.is_promoted = true;
    
    await this.studentRepository.save(student);

    return this.findOne(id, schoolId);
  }

  async graduate(id: string, schoolId: string, graduationDate?: Date) {
    const student = await this.findOne(id, schoolId);
    
    student.status = 'graduated';
    student.is_alumni = true;
    student.leaving_date = graduationDate || new Date();
    student.leaving_reason = 'Graduated from school';
    
    await this.studentRepository.save(student);

    return this.findOne(id, schoolId);
  }

  async getStudentsByClass(schoolId: string, className: string, section?: string) {
    const whereConditions: any = {
      school_id: schoolId,
      current_class: className,
      status: 'active',
      is_alumni: false
    };

    if (section) {
      whereConditions.section = section;
    }

    const students = await this.studentRepository.find({
      where: whereConditions,
      relations: ['school'],
      order: { roll_number: 'ASC', name: 'ASC' },
    });

    return students;
  }

  async getStudentStats(schoolId: string) {
    // Verify school exists
    const school = await this.schoolRepository.findOne({
      where: { id: schoolId }
    });

    if (!school) {
      throw new NotFoundException('School not found');
    }

    const [
      totalStudents,
      activeStudents,
      alumniCount,
      genderStats,
      classStats,
      ageStats,
      avgAge
    ] = await Promise.all([
      this.studentRepository.count({ where: { school_id: schoolId, is_alumni: false } }),
      this.studentRepository.count({ where: { school_id: schoolId, status: 'active', is_alumni: false } }),
      this.studentRepository.count({ where: { school_id: schoolId, is_alumni: true } }),
      this.studentRepository
        .createQueryBuilder('student')
        .select('student.gender', 'gender')
        .addSelect('COUNT(*)', 'count')
        .where('student.school_id = :schoolId', { schoolId })
        .andWhere('student.is_alumni = false')
        .groupBy('student.gender')
        .getRawMany(),
      this.studentRepository
        .createQueryBuilder('student')
        .select('student.current_class', 'class')
        .addSelect('COUNT(*)', 'count')
        .where('student.school_id = :schoolId', { schoolId })
        .andWhere('student.is_alumni = false')
        .groupBy('student.current_class')
        .orderBy('student.current_class', 'ASC')
        .getRawMany(),
      this.studentRepository
        .createQueryBuilder('student')
        .select('student.age', 'age')
        .addSelect('COUNT(*)', 'count')
        .where('student.school_id = :schoolId', { schoolId })
        .andWhere('student.is_alumni = false')
        .andWhere('student.age IS NOT NULL')
        .groupBy('student.age')
        .orderBy('student.age', 'ASC')
        .getRawMany(),
      this.studentRepository
        .createQueryBuilder('student')
        .select('AVG(student.age)', 'avg')
        .where('student.school_id = :schoolId', { schoolId })
        .andWhere('student.is_alumni = false')
        .andWhere('student.age IS NOT NULL')
        .getRawOne(),
    ]);

    const genderDistribution = genderStats.reduce((acc, curr) => {
      acc[curr.gender] = parseInt(curr.count);
      return acc;
    }, {});

    const classDistribution = classStats.reduce((acc, curr) => {
      acc[curr.class] = parseInt(curr.count);
      return acc;
    }, {});

    const ageDistribution = ageStats.reduce((acc, curr) => {
      acc[curr.age] = parseInt(curr.count);
      return acc;
    }, {});

    return {
      totalStudents,
      activeStudents,
      alumniCount,
      inactiveStudents: totalStudents - activeStudents,
      genderDistribution,
      classDistribution,
      ageDistribution,
      averageAge: avgAge?.avg ? parseFloat(avgAge.avg).toFixed(1) : null,
    };
  }
}