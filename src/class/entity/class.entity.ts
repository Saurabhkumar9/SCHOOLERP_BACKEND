import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  Index,
} from 'typeorm';
import { School } from '../../school/entity/school.entity';

@Entity('classes')
@Index(['school', 'name'], { unique: true })
export class ClassEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string; // Nursery, LKG, 1 ... 12

  @Column({ nullable: true })
  displayOrder: number;

  @ManyToOne(() => School, (school) => school.classes, {
    onDelete: 'CASCADE',
  })
  school: School;
}
