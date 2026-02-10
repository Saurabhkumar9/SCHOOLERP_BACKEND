import {
  IsEmail,
  IsString,
  IsNotEmpty,
  MinLength,
  MaxLength,
  Length,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO for resetting user password using OTP
 * Endpoint: POST /auth/reset-password
 */
export class ResetPasswordDto {
  /**
   * Registered email address of the user
   */
  @ApiProperty({
    example: 'user@email.com',
    description: 'Registered email address of the user',
  })
  @IsEmail({}, { message: 'Email must be a valid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  /**
   * One-time password sent to the user
   */
  @ApiProperty({
    example: '123456',
    description: '6-digit OTP sent to the registered email',
    minLength: 6,
    maxLength: 6,
  })
  @IsString({ message: 'OTP must be a string' })
  @IsNotEmpty({ message: 'OTP is required' })
  @Length(6, 6, { message: 'OTP must be exactly 6 digits' })
  otp: string;

  /**
   * New password to replace the old password
   */
  @ApiProperty({
    example: 'NewPassword@123',
    description: 'New password (minimum 8 characters)',
    minLength: 8,
    writeOnly: true,
  })
  @IsString({ message: 'New password must be a string' })
  @IsNotEmpty({ message: 'New password is required' })
  @MinLength(8, { message: 'New password must be at least 8 characters long' })
  @MaxLength(20, { message: 'New password must not exceed 20 characters' })
  newPassword: string;
}
