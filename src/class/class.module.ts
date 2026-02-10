// src/class/class.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClassEntity } from './entity/class.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([ClassEntity]),
  ],
  exports: [
    TypeOrmModule, // Export to make ClassEntity repository available in other modules
  ],
})
export class ClassModule {}