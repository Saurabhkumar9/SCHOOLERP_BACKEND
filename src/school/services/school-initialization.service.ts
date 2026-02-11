// src/school/services/school-initialization.service.ts
import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { School } from '../entity/school.entity';
import { ClassEntity } from '../../class/entity/class.entity';
import { User } from '../../user/entities/user.entity';
import { AcademicSessionService } from '../../academic/services/academic-session.service'; // NEW IMPORT

@Injectable()
export class SchoolInitializationService {
  private readonly logger = new Logger(SchoolInitializationService.name);

  constructor(
    @InjectRepository(School)
    private readonly schoolRepository: Repository<School>,
    @InjectRepository(ClassEntity)
    private readonly classRepository: Repository<ClassEntity>,
    private readonly academicSessionService: AcademicSessionService, // NEW DEPENDENCY
  ) { }

  async createDefaultSchoolForUser(user: User): Promise<School> {
    try {
      // Generate unique school code
      const schoolCode = this.generateSchoolCode(user.name);

      // Create school with user as owner
      const school = this.schoolRepository.create({
        name: `${user.name}'s School`,
        code: schoolCode,
        email: user.email,
        phone: user.phone || 'Not provided',
        address: 'Address to be updated',
        city: 'City to be updated',
        state: 'State to be updated',
        country: 'Country to be updated',
        pincode: '000000',
        timezone: 'Asia/Kolkata',
        currency: 'INR',
        language: 'en',
        dateFormat: 'DD/MM/YYYY',
        academicYearStartMonth: 4,
        academicYearEndMonth: 3,
        status: 'active',
        organizationType: 'School',
        category: 'Private',
        establishedYear: new Date().getFullYear(),
        owner: user,
      });

      const savedSchool = await this.schoolRepository.save(school);

      // Create default classes from Nursery to 12
      await this.createDefaultClasses(savedSchool);

      // Create initial academic session - NEW FUNCTIONALITY
      await this.createInitialAcademicSession(savedSchool.id);

      this.logger.log(`Default school created for user: ${user.email} (School Code: ${schoolCode})`);
      return savedSchool;
    } catch (error) {
      this.logger.error(`Failed to create school for user ${user.email}:`, error);
      throw error;
    }
  }

  async createDefaultClasses(school: School): Promise<ClassEntity[]> {
    try {
      // Define classes from Nursery to 12
      const defaultClasses = [
        { name: 'Nursery', displayOrder: 1 },
        { name: 'LKG', displayOrder: 2 },
        { name: 'UKG', displayOrder: 3 },
        { name: '1', displayOrder: 4 },
        { name: '2', displayOrder: 5 },
        { name: '3', displayOrder: 6 },
        { name: '4', displayOrder: 7 },
        { name: '5', displayOrder: 8 },
        { name: '6', displayOrder: 9 },
        { name: '7', displayOrder: 10 },
        { name: '8', displayOrder: 11 },
        { name: '9', displayOrder: 12 },
        { name: '10', displayOrder: 13 },
        { name: '11', displayOrder: 14 },
        { name: '12', displayOrder: 15 },
      ];

      // Create class entities
      const classEntities = defaultClasses.map(classData =>
        this.classRepository.create({
          name: classData.name,
          displayOrder: classData.displayOrder,
          school: school,
        })
      );

      // Save all classes
      const savedClasses = await this.classRepository.save(classEntities);

      this.logger.log(`Created ${savedClasses.length} default classes for school: ${school.code}`);
      return savedClasses;
    } catch (error) {
      this.logger.error(`Failed to create classes for school ${school.code}:`, error);
      // Don't throw - return empty array to allow school creation to succeed
      return [];
    }
  }

  /**
   * NEW METHOD: Create initial academic session for school
   * This method is called after school creation to auto-create the first academic session
   */
  private async createInitialAcademicSession(schoolId: string): Promise<void> {
    try {
      // Call the academic session service to create initial session
      const session = await this.academicSessionService.createInitialSessionForSchool(schoolId);

      // Update the current session flag
      await this.academicSessionService.updateCurrentSession(schoolId);

      this.logger.log(`Created initial academic session: ${session.name} for school ID: ${schoolId}`);
    } catch (error) {
      this.logger.error(`Failed to create academic session for school ${schoolId}:`, error);
      // Don't throw error - session creation failure shouldn't break school creation
      // School admin can create session manually later
    }
  }

  async addClassToSchool(schoolId: string, className: string, displayOrder?: number): Promise<ClassEntity> {
    const school = await this.schoolRepository.findOne({ where: { id: schoolId } });

    if (!school) {
      throw new Error(`School with ID ${schoolId} not found`);
    }

    const classEntity = this.classRepository.create({
      name: className,
      displayOrder: displayOrder,
      school: school,
    });

    return await this.classRepository.save(classEntity);
  }

  async getClassesBySchool(schoolId: string): Promise<ClassEntity[]> {
    return await this.classRepository.find({
      where: { school: { id: schoolId } },
      order: { displayOrder: 'ASC' },
      relations: ['school'],
    });
  }

  private generateSchoolCode(name: string): string {
    // Clean name - remove non-alphabetic characters
    const cleanName = name.replace(/[^a-zA-Z]/g, '');

    // Get first 3 letters (pad with 'X' if shorter)
    const prefix = cleanName.substring(0, 3).toUpperCase().padEnd(3, 'X');

    // Add random 4-digit number
    const randomNum = Math.floor(1000 + Math.random() * 9000);

    // Add current year suffix
    const yearSuffix = new Date().getFullYear().toString().slice(-2);

    return `${prefix}${randomNum}${yearSuffix}`;
  }
}