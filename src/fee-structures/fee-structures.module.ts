import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FeeStructuresController } from './fee-structures.controller';
import { FeeStructuresService } from './fee-structures.service';
import { FeeStructuresRepository } from './fee-structures.repository';
import { FeeStructure } from './entity/fee-structure.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FeeStructure])],
  controllers: [FeeStructuresController],
  providers: [FeeStructuresService, FeeStructuresRepository],
  exports: [FeeStructuresService, FeeStructuresRepository],
})
export class FeeStructuresModule {}