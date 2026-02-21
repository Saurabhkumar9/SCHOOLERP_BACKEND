import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { ClassEntity } from '../../class/entity/class.entity';
import { FeeStructure } from '../../fee-structures/entity/fee-structure.entity';
import { Teacher } from '../../teacher/entities/teacher.entity';
import { Student } from '../../student/entities/student.entity';
import { Attendance } from '../../attendance/entities/attendance.entity';

@Entity('schools')
export class School {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  code: string;

  @Column({ nullable: true })
  logoUrl: string;

  @Column({ nullable: true })
  coverImageUrl: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @Column({ nullable: true })
  alternatePhone: string;

  @Column({ nullable: true })
  website: string;

  @Column('text')
  address: string;

  @Column()
  city: string;

  @Column()
  state: string;

  @Column()
  country: string;

  @Column()
  pincode: string;

  @Column()
  timezone: string;

  @Column()
  currency: string;

  @Column()
  language: string;

  @Column()
  dateFormat: string;

  @Column()
  academicYearStartMonth: number;

  @Column()
  academicYearEndMonth: number;

  @Column({ default: 'active' })
  status: string;

  @Column({ nullable: true })
  subscriptionPlan: string;

  @Column({ type: 'date', nullable: true })
  subscriptionExpiry: Date;

  @Column()
  organizationType: string;

  @Column()
  category: string;

  @Column()
  establishedYear: number;

  // 🔐 OWNER (matches `owner_id` from Mongo)
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  owner: User;

  // Academic structure
  @OneToMany(() => ClassEntity, (cls) => cls.school)
  classes: ClassEntity[];

  @OneToMany(() => FeeStructure, feeStructure => feeStructure.school)
  fee_structures: FeeStructure[];
  
  @OneToMany(() => Attendance, (attendance) => attendance.student)
  attendance: Attendance[];


  @OneToMany(() => Teacher, (teacher) => teacher.school)
  teachers: Teacher[];

   @OneToMany(() => Student, (student) => student.school)
  students: Student[];


  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
