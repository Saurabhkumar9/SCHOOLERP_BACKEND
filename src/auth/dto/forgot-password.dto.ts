import { IsEmail, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO for requesting a password reset
 * Endpoint: POST /auth/forgot-password
 */
export class ForgotPasswordDto {
  /**
   * Registered email address of the user
   */
  @ApiProperty({
    example: 'user@email.com',
    description: 'Registered email address to receive password reset OTP',
  })
  @IsEmail({}, { message: 'Email must be a valid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;
}
