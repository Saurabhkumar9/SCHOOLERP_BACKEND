import { IsEmail, IsString, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO for user login
 * Endpoint: POST /auth/login
 */
export class LoginDto {
  /**
   * Registered email address
   */
  @ApiProperty({
    example: 'user@email.com',
    description: 'Registered email address of the user',
  })
  @IsEmail({}, { message: 'Email must be a valid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  /**
   * User password (plain text, validated and compared with hashed password)
   */
  @ApiProperty({
    example: 'Password@123',
    description: 'User account password',
    writeOnly: true,
    minLength: 8,
  })
  @IsString({ message: 'Password must be a string' })
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  password: string;
}
