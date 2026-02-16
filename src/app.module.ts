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
// import 'dotenv/config';




// console.log(process.env.DATABASE_URL)

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),


    // PostgreSQL (Supabase) Connection
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: 'postgresql://postgres:qCLhqDzldqUTW6jj@db.zybrezhypfdnhfaoaypo.supabase.co:5432/postgres',
      autoLoadEntities: true,
      synchronize: true,  //this line allow not create nest js to create
      ssl: {
        rejectUnauthorized: false,
      },
      logging: true,
    }),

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
export class AppModule { }
