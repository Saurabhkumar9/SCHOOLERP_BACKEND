import {
  IsEmail,
  IsString,
  IsNotEmpty,
  MinLength,
  MaxLength,
  IsOptional,
  IsPhoneNumber,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * DTO for user registration
 * Used in: POST /auth/register
 */
export class RegisterDto {
  /**
   * Full name of the user
   */
  @ApiProperty({
    example: 'Saurabh Kumar',
    description: 'Full name of the user',
    minLength: 2,
    maxLength: 100,
  })
  @IsString({ message: 'Name must be a string' })
  @IsNotEmpty({ message: 'Name is required' })
  @MinLength(2, { message: 'Name must be at least 2 characters long' })
  @MaxLength(100, { message: 'Name must not exceed 100 characters' })
  name: string;

  /**
   * User email (unique)
   */
  @ApiProperty({
    example: 'user@email.com',
    description: 'Unique email address used for login',
  })
  @IsEmail({}, { message: 'Email must be a valid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  /**
   * User password (plain text, will be hashed by backend)
   */
  @ApiProperty({
    example: 'Password@123',
    description: 'Password must be at least 8 characters long',
    minLength: 8,
    writeOnly: true,
  })
  @IsString({ message: 'Password must be a string' })
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  password: string;

  /**
   * Optional phone number
   */
  @ApiPropertyOptional({
    example: '+919876543210',
    description: 'Optional phone number with country code',
  })
  @IsOptional()
  @IsPhoneNumber(null!, { message: 'Phone number must be valid with country code' })
  phone?: string;

  /**
   * Optional user role
   *  Usually controlled by admin or backend logic
   */
  @ApiPropertyOptional({
    example: 'Student',
    description: 'User role (optional, usually assigned by system/admin)',
  })
  @IsOptional()
  @IsString({ message: 'Role must be a string' })
  role?: string;
}
