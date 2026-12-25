import { ApiProperty } from '@nestjs/swagger';

export class ErrorResponseDto {
  @ApiProperty({ example: 400 })
  statusCode: number;

  @ApiProperty({
    example: ['Name must not be empty'],
    description: 'A string or a list of validation messages',
  })
  message: string | string[];

  @ApiProperty({ example: 'Bad Request' })
  error: string;
}
