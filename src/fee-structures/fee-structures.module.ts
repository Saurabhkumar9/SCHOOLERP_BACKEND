import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FeeStructuresController } from './fee-structures.controller';
import { FeeStructuresService } from './fee-structures.service';
import { FeeStructuresRepository } from './fee-structures.repository';
import { FeeStructure } from './entity/fee-structure.entity';
import { School } from '../school/entity/school.entity';
import { AcademicSession } from '../academic/entity/academic-session.entity';
import { ClassEntity } from '../class/entity/class.entity';
import { IsEntityExistsConstraint } from '../common/validators/is-entity-exists.validator';

@Module({
  imports: [
    TypeOrmModule.forFeature([FeeStructure, School, AcademicSession, ClassEntity])
  ],
  controllers: [FeeStructuresController],
  providers: [
    FeeStructuresService, 
    FeeStructuresRepository,
    IsEntityExistsConstraint
  ],
  exports: [FeeStructuresService, FeeStructuresRepository],
})
export class FeeStructuresModule {}