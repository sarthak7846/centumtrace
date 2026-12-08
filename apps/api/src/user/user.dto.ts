import { PartialType } from '@nestjs/mapped-types';
import { IsString } from 'class-validator';

export class UserDto {
  @IsString()
  email!: string;

  @IsString()
  password!: string;

  @IsString()
  name!: string;
}

export class UpdateUserDto extends PartialType(UserDto) {}
