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

export class CreateUserDto {

  // Name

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


  // Email

  @ApiProperty({
    example: 'user@email.com',
    description: 'Unique email address of the user',
  })
  @IsEmail({}, { message: 'Email must be a valid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;


  // Password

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


  // Phone (Optional)

  @ApiPropertyOptional({
    example: '+919876543210',
    description: 'Optional phone number with country code',
  })
  @IsOptional()
  @IsPhoneNumber(null!, { message: 'Phone number must be valid' })
  phone?: string;


  // Role (Optional – Admin controlled)

  @ApiPropertyOptional({
    example: 'student',
    description: 'User role (optional, usually set by admin)',
  })
  @IsOptional()
  @IsString({ message: 'Role must be a string' })
  role?: string;
}
