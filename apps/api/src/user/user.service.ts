import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateUserDto, UserDto } from './user.dto';
import { prisma } from '@centumtrace/db';

@Injectable()
export class UserService {
  async createUser(user: UserDto) {
    const res = await prisma.user.create({
      data: user,
    });
    return res;
  }

  async updateUser(userId: string, updateUserDto: UpdateUserDto) {
    const res = await prisma.user.update({
      where: {
        id: userId,
      },
      data: updateUserDto,
    });

    return res;
  }

  async findByEmail(email: string) {
    const user = await prisma.user.findFirst({
      where: {
        email,
      },
    });

    return user;
  }

  async getUserById(id: string) {
    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        memberships: {
          include: {
            organization: true,
          },
        },
      },
    });

    if (!user) throw new NotFoundException('User not found');

    return user;
  }
}
