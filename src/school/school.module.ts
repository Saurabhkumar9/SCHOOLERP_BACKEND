// src/school/school.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { School } from './entity/school.entity';
import { ClassEntity } from '../class/entity/class.entity';
import { SchoolController } from './school.controller';
import { SchoolService } from './services/school.service';
import { SchoolInitializationService } from './services/school-initialization.service';
import { AcademicModule } from '../academic/academic.module'; // ✅ सही import

@Module({
  imports: [
    AcademicModule, // ✅ service वाला module
    TypeOrmModule.forFeature([School, ClassEntity]),
  ],
  controllers: [SchoolController],
  providers: [SchoolService, SchoolInitializationService],
  exports: [SchoolInitializationService, SchoolService],
})
export class SchoolModule {}
