import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';

export class StudentResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  school_id: string;

  @ApiProperty()
  admission_number: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  date_of_birth: Date;

  @ApiProperty()
  gender: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  phone: string;

  @ApiProperty()
  father_name: string;

  @ApiProperty()
  mother_name: string;

  @ApiProperty()
  address: string;

  @ApiProperty()
  current_class: string;

  @ApiProperty()
  section: string;

  @ApiProperty()
  roll_number: string;

  @ApiProperty()
  admission_date: Date;

  @ApiProperty()
  status: string;

  @ApiProperty()
  created_at: Date;

  @ApiProperty()
  updated_at: Date;

  @ApiProperty()
  school?: any;

  @Exclude()
  password: string;
}