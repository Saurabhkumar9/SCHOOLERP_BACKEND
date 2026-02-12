import { PartialType,ApiProperty} from '@nestjs/swagger';
import { SingleAttendanceDto } from './create-attendance.dto';

export class UpdateAttendanceDto extends PartialType(SingleAttendanceDto) {
  @ApiProperty({
    description: 'Attendance record ID',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid'
  })
//   @IsUUID()
  attendance_id: string;
}