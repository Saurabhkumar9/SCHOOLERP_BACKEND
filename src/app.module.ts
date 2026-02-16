import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './user/user.module';
import { OtpModule } from './otp/otp.module';
import { EmailModule } from './email/email.module';
import { SchoolController } from './school/school.controller';
import { SchoolModule } from './school/school.module';
import { ClassController } from './class/class.controller';
import { ClassModule } from './class/class.module';
import { AcademicSessionController } from './academic/academic.controller';
import { AcademicModule } from './academic/academic.module';
import { FeeStructuresModule } from './fee-structures/fee-structures.module';
import { FeeStructuresService } from './fee-structures/fee-structures.service';
import { TeacherModule } from './teacher/teacher.module';
import { StudentModule } from './student/student.module';
import { AttendanceModule } from './attendance/attendance.module';

@Module({
  imports: [
    // 1. Load environment variables
    ConfigModule.forRoot({
      isGlobal: true, // Makes ConfigService available everywhere
      envFilePath: '.env', // Specify the .env file path
    }),

    // 2. Configure database connection (BEST FOR BEGINNERS)
    TypeOrmModule.forRoot({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  autoLoadEntities: true,
  synchronize: true,
  ssl: {
    rejectUnauthorized: false,
  },
  logging: true,
}),

    // Your existing modules
    AuthModule,
    UsersModule,
    OtpModule,
    EmailModule,
    SchoolModule,
    ClassModule,
    AcademicModule,
    FeeStructuresModule,
    TeacherModule,
    StudentModule,
    AttendanceModule,
  ],
  controllers: [SchoolController, ClassController, AcademicSessionController],
  providers: [FeeStructuresService],
})
export class AppModule {
  // Optional: Add constructor to log when module initializes
  constructor() {
    console.log('🚀 AppModule initialized');
  }
}