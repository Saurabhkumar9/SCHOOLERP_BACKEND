// src/school/school.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { School } from './entity/school.entity';
import { ClassEntity } from '../class/entity/class.entity';
import { SchoolController } from './school.controller';
import { SchoolService } from './services/school.service';
import { SchoolInitializationService } from './services/school-initialization.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([School, ClassEntity]),
  ],
  controllers: [SchoolController],
  providers: [SchoolService, SchoolInitializationService],
  exports: [SchoolInitializationService, SchoolService], // Export both services
})
export class SchoolModule {}