import { Body, Controller, Get, Patch, Post, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { User } from 'src/auth/user.decorator';
import { UserPayload } from 'src/common/interfaces/user-payload.interface';
import { EmailChangeDto, UpdatePasswordDto, UpdateUserDto } from './user.dto';

@Controller('user')
@UseGuards(JwtAuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  async getUserById(@User() user: UserPayload) {
    return this.userService.getUserById(user.sub);
  }

  @Patch()
  async updateUser(
    @User() user: UserPayload,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.userService.updateUser(user.sub, updateUserDto);
  }

  @Patch('me/password')
  async changeUserPassword(
    @User() user: UserPayload,
    @Body() updatePasswordDto: UpdatePasswordDto,
  ) {
    const { currentPassword, newPassword } = updatePasswordDto;
    return this.userService.updatePassword(
      user.sub,
      currentPassword,
      newPassword,
    );
  }

  @Post('me/email-change/request')
  async requestEmailChange(
    @User() user: UserPayload,
    @Body() emailChangeDto: EmailChangeDto,
  ) {
    return this.userService.requestEmailChange(
      user.sub,
      emailChangeDto.newEmail,
    );
  }

  @Post('me/email-change/verify')
  async verifyEmailOTP(
    @User() user: UserPayload,
    @Body()
    body: {
      otp: string;
    },
  ) {
    return this.userService.verifyEmailOTP(user.sub, body.otp);
  }
}
