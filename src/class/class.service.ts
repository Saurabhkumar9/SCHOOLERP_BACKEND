import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClassEntity } from './entity/class.entity';

@Injectable()
export class ClassService {
  constructor(
    @InjectRepository(ClassEntity)
    private classRepository: Repository<ClassEntity>,
  ) {}

  async findAllBySchool(schoolId: string) {
    const classes = await this.classRepository.find({
      where: { id: schoolId },
      order: { displayOrder: 'ASC', name: 'ASC' },
      relations: ['school']
    });

    return {
      data: classes,
      total: classes.length,
      message: 'Classes fetched successfully'
    };
  }

  async findOne(id: string, schoolId: string) {
    const classData = await this.classRepository.findOne({
      where: { id, school: { id: schoolId } },
      relations: ['school']
    });

    if (!classData) {
      throw new NotFoundException('Class not found');
    }

    return classData;
  }
}