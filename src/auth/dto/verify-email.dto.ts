import { IsEmail, IsString, IsNotEmpty, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO used for verifying user email with OTP
 * Endpoint: POST /auth/verify-email
 */
export class VerifyEmailDto {
  /**
   * User email address to be verified
   */
  @ApiProperty({
    example: 'user@email.com',
    description: 'Registered email address of the user',
  })
  @IsEmail({}, { message: 'Email must be a valid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  /**
   * One-time password sent to the user email
   */
  @ApiProperty({
    example: '123456',
    description: '6-digit one-time password sent to user email',
    minLength: 6,
    maxLength: 6,
  })
  @IsString({ message: 'OTP must be a string' })
  @IsNotEmpty({ message: 'OTP is required' })
  @Length(6, 6, { message: 'OTP must be exactly 6 digits' })
  otp: string;
}
