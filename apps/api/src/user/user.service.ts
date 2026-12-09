import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotAcceptableException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { UpdateUserDto, UserDto } from './user.dto';
import { EmailVerificationStatus, prisma } from '@centumtrace/db';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { normalizeString } from 'src/common/utils/string.util';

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

  async updatePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ) {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        password: true,
      },
    });

    if (!user) throw new NotFoundException('User not found');

    const isPasswordValid = await bcrypt.compare(
      currentPassword,
      user.password,
    );
    if (!isPasswordValid) throw new UnauthorizedException();

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        password: hashedPassword,
      },
    });

    return {
      data: {
        message: 'Password changed successfully',
      },
    };
  }

  async findByEmail(email: string) {
    const user = await prisma.user.findFirst({
      where: {
        email,
      },
    });

    return user;
  }

  async requestEmailChange(userId: string, newEmail: string) {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        email: true,
      },
    });

    if (!user) throw new NotFoundException('User not found');
    const newEmailNormalized = normalizeString(newEmail);
    if (newEmailNormalized === user.email)
      throw new NotAcceptableException(
        'Current and new email must be different',
      );

    const existingUser = await this.findByEmail(newEmailNormalized);
    if (existingUser)
      throw new ConflictException('User with this email already exists');

    const otp = crypto.randomInt(0, 1000000).toString().padStart(6, '0');
    const otpHash = await bcrypt.hash(otp, 10);

    const existingRequest = await prisma.emailChangeVerification.findFirst({
      where: {
        userId,
        newEmail: newEmailNormalized,
        status: EmailVerificationStatus.PENDING,
      },
    });

    if (existingRequest) {
      const timeSinceLastSent =
        new Date().getTime() - existingRequest.lastSentAt.getTime();
      const isCooldownPassed = timeSinceLastSent < 60000;
      if (!isCooldownPassed) {
        throw new BadRequestException('Wait for 60 sec before resending again');
      } else if (existingRequest.attempts < 5) {
        await prisma.emailChangeVerification.update({
          where: {
            id: existingRequest.id,
          },
          data: {
            otpHash,
            lastSentAt: new Date(),
            attempts: existingRequest.attempts + 1,
          },
        });

        return {
          data: { otp },
        };
      } else if (timeSinceLastSent >= 3600000) {
        await prisma.emailChangeVerification.update({
          where: {
            id: existingRequest.id,
          },
          data: {
            otpHash,
            lastSentAt: new Date(),
            attempts: 1,
          },
        });

        return {
          data: { otp },
        };
      } else
        throw new BadRequestException(
          "You've exhausted your resend limits. Please resend after an hour.",
        );
    }

    await prisma.emailChangeVerification.create({
      data: {
        userId,
        newEmail: newEmailNormalized,
        otpHash,
      },
    });

    return {
      data: { otp },
    };
  }

  async verifyEmailOTP(userId: string, otp: string) {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        email: true,
      },
    });

    if (!user) throw new NotFoundException('User not found');

    const existingRequest = await prisma.emailChangeVerification.findFirst({
      where: {
        userId,
        status: EmailVerificationStatus.PENDING,
      },
    });

    if (!existingRequest) throw new BadRequestException('No otp requested');

    if (new Date().getTime() - existingRequest.lastSentAt.getTime() >= 300000) {
      throw new BadRequestException('Invalid otp');
    }

    const isOtpValid = await bcrypt.compare(
      otp,
      existingRequest.otpHash,
    );

    if (!isOtpValid) throw new BadRequestException('Invalid otp');

    await Promise.all([
      prisma.emailChangeVerification.update({
        where: {
          id: existingRequest.id,
        },
        data: {
          status: EmailVerificationStatus.VERIFIED,
        },
      }),
      prisma.user.update({
        where: {
          id: userId,
        },
        data: {
          email: existingRequest.newEmail,
          emailVerifiedAt: new Date(),
        },
      }),
    ]);

    return {
      data: {
        message: 'Email verified successfully',
      },
    };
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
