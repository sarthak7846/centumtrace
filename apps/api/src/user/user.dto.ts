import { IsNotEmpty, isNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class UserDto {
  @IsString()
  email!: string;

  @IsString()
  password!: string;

  @IsString()
  name!: string;
}

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  name!: string;
}

export class UpdatePasswordDto {
  @IsString()
  currentPassword!: string;

  @IsString()
  newPassword!: string;
}

export class EmailChangeDto {
  @IsString()
  @IsNotEmpty()
  newEmail!: string;
}
