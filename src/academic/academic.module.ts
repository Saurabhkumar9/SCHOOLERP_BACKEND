// src/academic/academic.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AcademicSession } from './entity/academic-session.entity';
import { School } from '../school/entity/school.entity';
import { AcademicSessionService } from './services/academic-session.service';
import { AcademicSessionController } from './academic.controller';
import { SchoolService } from '../school/services/school.service';
// import { ScheduleModule } from '@nestjs/schedule';
// import { SessionAutoCreateTask } from './tasks/session-auto-create.task';

@Module({
  imports: [
    TypeOrmModule.forFeature([AcademicSession, School,SchoolService]),
    // ScheduleModule.forRoot(),
  ],
  controllers: [AcademicSessionController],
  providers: [AcademicSessionService],
  exports: [AcademicSessionService],
})
export class AcademicModule {}