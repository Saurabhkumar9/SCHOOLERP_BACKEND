// src/academic/services/academic-session.service.ts
import { Injectable, Logger, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AcademicSession } from '../entity/academic-session.entity';
import { School } from '../../school/entity/school.entity';
import { CreateSessionDto } from '../dto/create-session.dto';
import { SessionResponseDto } from '../dto/session-response.dto';

export class CreateSessionResponseDto {
  @ApiProperty({ description: 'Session ID', example: '123e4567-e89b-12d3-a456-426614174002' })
  id: string;

  @ApiProperty({ description: 'Session name', example: '2024-25' })
  name: string;

  @ApiProperty({ description: 'Session code', example: 'S2024' })
  code: string;

  @ApiProperty({ description: 'Start date', example: '2024-04-01' })
  startDate: Date;

  @ApiProperty({ description: 'End date', example: '2025-03-31' })
  endDate: Date;

  @ApiProperty({ description: 'Message', example: 'Academic session created successfully' })
  message: string;
}

export class UpcomingSessionsQueryDto {
  @ApiPropertyOptional({ 
    description: 'Number of upcoming sessions to retrieve', 
    example: 5, 
    default: 5 
  })
  limit?: number = 5;
}

@Injectable()
export class AcademicSessionService {
  private readonly logger = new Logger(AcademicSessionService.name);

  constructor(
    @InjectRepository(AcademicSession)
    private readonly sessionRepository: Repository<AcademicSession>,
    @InjectRepository(School)
    private readonly schoolRepository: Repository<School>,
  ) {}

  /**
   * Generate session name in format "YYYY-YY" (e.g., 2024-25)
   */
  generateSessionName(year: number): string {
    const nextYear = (year + 1) % 100; // Get last 2 digits
    return `${year}-${nextYear.toString().padStart(2, '0')}`;
  }

  /**
   * Generate session code in format "SYYYY" (e.g., S2024)
   */
  generateSessionCode(year: number): string {
    return `S${year}`;
  }

  /**
   * Calculate session dates (April 1 to March 31)
   */
  calculateSessionDates(year: number): { startDate: Date; endDate: Date } {
    const startDate = new Date(year, 3, 1); // April 1 (month is 0-indexed)
    const endDate = new Date(year + 1, 2, 31); // March 31 next year
    return { startDate, endDate };
  }

  /**
   * Create session for a school
   */
  async createSessionForSchool(schoolId: string, year: number): Promise<AcademicSession> {
    const school = await this.schoolRepository.findOne({ where: { id: schoolId } });
    
    if (!school) {
      throw new NotFoundException(`School with ID ${schoolId} not found`);
    }

    // Generate session name and code
    const name = this.generateSessionName(year);
    const code = this.generateSessionCode(year);
    const { startDate, endDate } = this.calculateSessionDates(year);

    // Check if session already exists
    const existingSession = await this.sessionRepository.findOne({
      where: { schoolId, code }
    });

    if (existingSession) {
      return existingSession;
    }

    // Create new session
    const session = this.sessionRepository.create({
      name,
      code,
      startDate,
      endDate,
      school,
      schoolId,
      isCurrent: false, // Will be set based on current date
      status: 'active',
      termStructure: this.generateDefaultTermStructure(startDate, endDate),
      holidays: this.generateDefaultHolidays(startDate, endDate),
    });

    return await this.sessionRepository.save(session);
  }

  /**
   * Create initial session for new school
   * Determines which session to create based on current month
   */
  async createInitialSessionForSchool(schoolId: string): Promise<AcademicSession> {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1; // 1-12

    let sessionYear: number;

    // If current month is Jan-Mar, create session for previous academic year
    if (currentMonth >= 1 && currentMonth <= 3) {
      sessionYear = currentYear - 1;
    } else {
      // April-Dec, create session for current academic year
      sessionYear = currentYear;
    }

    return await this.createSessionForSchool(schoolId, sessionYear);
  }

  /**
   * Auto-create next year's session (can be called annually)
   */
  async autoCreateNextSession(schoolId: string): Promise<AcademicSession> {
    // Get the latest session
    const latestSession = await this.sessionRepository.findOne({
      where: { schoolId },
      order: { startDate: 'DESC' }
    });

    let nextYear: number;

    if (latestSession) {
      // Get year from latest session and increment
      nextYear = latestSession.startDate.getFullYear() + 1;
    } else {
      // If no session exists, calculate based on current date
      const currentDate = new Date();
      const currentYear = currentDate.getFullYear();
      const currentMonth = currentDate.getMonth() + 1;

      if (currentMonth >= 1 && currentMonth <= 3) {
        nextYear = currentYear - 1;
      } else {
        nextYear = currentYear;
      }
    }

    return await this.createSessionForSchool(schoolId, nextYear);
  }

  /**
   * Update current session flag based on date
   */
  async updateCurrentSession(schoolId: string): Promise<void> {
    const currentDate = new Date();
    
    // Reset all sessions to not current
    await this.sessionRepository.update(
      { schoolId, isCurrent: true },
      { isCurrent: false }
    );

    // Find session that contains current date
    const currentSession = await this.sessionRepository.createQueryBuilder('session')
      .where('session.schoolId = :schoolId', { schoolId })
      .andWhere('session.startDate <= :currentDate', { currentDate })
      .andWhere('session.endDate >= :currentDate', { currentDate })
      .andWhere('session.status = :status', { status: 'active' })
      .getOne();

    if (currentSession) {
      await this.sessionRepository.update(
        { id: currentSession.id },
        { isCurrent: true }
      );
    }
  }

  /**
   * Get all sessions for a school
   */
  async getSessionsBySchool(schoolId: string): Promise<SessionResponseDto[]> {
    const school = await this.schoolRepository.findOne({ where: { id: schoolId } });
    
    if (!school) {
      throw new NotFoundException(`School with ID ${schoolId} not found`);
    }

    const sessions = await this.sessionRepository.find({
      where: { schoolId },
      order: { startDate: 'DESC' }
    });

    return sessions.map(session => this.mapToResponseDto(session));
  }

  /**
   * Get current session for a school
   */
  async getCurrentSession(schoolId: string): Promise<SessionResponseDto | null> {
    const school = await this.schoolRepository.findOne({ where: { id: schoolId } });
    
    if (!school) {
      throw new NotFoundException(`School with ID ${schoolId} not found`);
    }

    const session = await this.sessionRepository.findOne({
      where: { schoolId, isCurrent: true }
    });

    return session ? this.mapToResponseDto(session) : null;
  }

  /**
   * Get session by ID
   */
  async getSessionById(id: string): Promise<SessionResponseDto> {
    const session = await this.sessionRepository.findOne({
      where: { id },
      relations: ['school'],
    });

    if (!session) {
      throw new NotFoundException(`Academic session with ID ${id} not found`);
    }

    return this.mapToResponseDto(session);
  }

  /**
   * Get upcoming sessions for a school
   */
  async getUpcomingSessions(schoolId: string, limit: number = 5): Promise<SessionResponseDto[]> {
    const school = await this.schoolRepository.findOne({ where: { id: schoolId } });
    
    if (!school) {
      throw new NotFoundException(`School with ID ${schoolId} not found`);
    }

    const currentDate = new Date();
    
    const sessions = await this.sessionRepository.createQueryBuilder('session')
      .where('session.schoolId = :schoolId', { schoolId })
      .andWhere('session.startDate > :currentDate', { currentDate })
      .andWhere('session.status = :status', { status: 'active' })
      .orderBy('session.startDate', 'ASC')
      .take(limit)
      .getMany();

    return sessions.map(session => this.mapToResponseDto(session));
  }

  /**
   * Get past sessions for a school
   */
  async getPastSessions(schoolId: string, limit: number = 5): Promise<SessionResponseDto[]> {
    const school = await this.schoolRepository.findOne({ where: { id: schoolId } });
    
    if (!school) {
      throw new NotFoundException(`School with ID ${schoolId} not found`);
    }

    const currentDate = new Date();
    
    const sessions = await this.sessionRepository.createQueryBuilder('session')
      .where('session.schoolId = :schoolId', { schoolId })
      .andWhere('session.endDate < :currentDate', { currentDate })
      .andWhere('session.status = :status', { status: 'active' })
      .orderBy('session.endDate', 'DESC')
      .take(limit)
      .getMany();

    return sessions.map(session => this.mapToResponseDto(session));
  }

  /**
   * Manually create a session (for admin use)
   */
  async createSessionManually(schoolId: string, createSessionDto: CreateSessionDto): Promise<SessionResponseDto> {
    const school = await this.schoolRepository.findOne({ where: { id: schoolId } });
    
    if (!school) {
      throw new NotFoundException(`School with ID ${schoolId} not found`);
    }

    // Check if session with same code already exists
    const existingSession = await this.sessionRepository.findOne({
      where: { schoolId, code: createSessionDto.code }
    });

    if (existingSession) {
      throw new BadRequestException(`Session with code ${createSessionDto.code} already exists for this school`);
    }

    // Validate dates
    if (createSessionDto.startDate >= createSessionDto.endDate) {
      throw new BadRequestException('Start date must be before end date');
    }

    // Create new session
    const session = this.sessionRepository.create({
      ...createSessionDto,
      school,
      schoolId,
    });

    const savedSession = await this.sessionRepository.save(session);
    
    // Update current session flag if needed
    if (createSessionDto.isCurrent) {
      await this.updateCurrentSession(schoolId);
    }

    return this.mapToResponseDto(savedSession);
  }

  /**
   * Update session by ID
   */
  async updateSession(id: string, updateData: Partial<CreateSessionDto>): Promise<SessionResponseDto> {
    const session = await this.sessionRepository.findOne({ where: { id } });

    if (!session) {
      throw new NotFoundException(`Academic session with ID ${id} not found`);
    }

    // Check if updating code to one that already exists
    if (updateData.code && updateData.code !== session.code) {
      const existingSession = await this.sessionRepository.findOne({
        where: { schoolId: session.schoolId, code: updateData.code }
      });

      if (existingSession) {
        throw new BadRequestException(`Session with code ${updateData.code} already exists for this school`);
      }
    }

    // Validate dates if both are being updated
    if (updateData.startDate && updateData.endDate) {
      if (updateData.startDate >= updateData.endDate) {
        throw new BadRequestException('Start date must be before end date');
      }
    } else if (updateData.startDate && updateData.startDate >= session.endDate) {
      throw new BadRequestException('Start date must be before end date');
    } else if (updateData.endDate && session.startDate >= updateData.endDate) {
      throw new BadRequestException('Start date must be before end date');
    }

    Object.assign(session, updateData);
    const updatedSession = await this.sessionRepository.save(session);

    // Update current session flag if isCurrent was changed
    if (updateData.isCurrent !== undefined) {
      await this.updateCurrentSession(session.schoolId);
    }

    return this.mapToResponseDto(updatedSession);
  }

  /**
   * Delete session by ID
   */
  async deleteSession(id: string): Promise<void> {
    const session = await this.sessionRepository.findOne({ where: { id } });

    if (!session) {
      throw new NotFoundException(`Academic session with ID ${id} not found`);
    }

    // Prevent deletion of current session
    if (session.isCurrent) {
      throw new BadRequestException('Cannot delete the current academic session');
    }

    await this.sessionRepository.remove(session);
  }

  private generateDefaultTermStructure(startDate: Date, endDate: Date): any {
    // Create default term structure
    const termStart = new Date(startDate);
    const termEnd = new Date(endDate);
    
    return {
      terms: [
        {
          name: 'Term 1',
          startDate: new Date(termStart.getFullYear(), termStart.getMonth(), termStart.getDate()),
          endDate: new Date(termStart.getFullYear(), 8, 30), // Sept 30
        },
        {
          name: 'Term 2',
          startDate: new Date(termStart.getFullYear(), 9, 1), // Oct 1
          endDate: new Date(termEnd.getFullYear(), 2, 31), // March 31
        }
      ]
    };
  }

  private generateDefaultHolidays(startDate: Date, endDate: Date): any {
  

    // Add some default holidays
    const holidays :any =  [];
    const year = startDate.getFullYear();
    
    // Add common Indian holidays
    holidays.push(
      { name: 'Independence Day', date: new Date(year, 7, 15), type: 'national' },
      { name: 'Gandhi Jayanti', date: new Date(year, 9, 2), type: 'national' },
      { name: 'Diwali', date: this.calculateDiwaliDate(year), type: 'festival' },
      { name: 'Christmas', date: new Date(year, 11, 25), type: 'festival' }
    );

    return holidays;
  }

  private calculateDiwaliDate(year: number): Date {
    // Simplified Diwali calculation (usually Oct-Nov)
    return new Date(year, 9, Math.floor(Math.random() * 15) + 20);
  }

  private mapToResponseDto(session: AcademicSession): SessionResponseDto {
    return {
      id: session.id,
      schoolId: session.schoolId,
      name: session.name,
      code: session.code,
      startDate: session.startDate,
      endDate: session.endDate,
      isCurrent: session.isCurrent,
      termStructure: session.termStructure,
      holidays: session.holidays,
      status: session.status,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
    };
  }
}