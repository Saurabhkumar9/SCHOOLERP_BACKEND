import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './user/user.module';
import { OtpModule } from './otp/otp.module';
import { EmailModule } from './email/email.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),


    // PostgreSQL (Supabase) Connection
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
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

  ],
})
export class AppModule { }
