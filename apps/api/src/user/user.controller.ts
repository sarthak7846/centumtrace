import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { User } from 'src/auth/user.decorator';
import { UserPayload } from 'src/common/interfaces/user-payload.interface';
import { UpdateUserDto } from './user.dto';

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
}
