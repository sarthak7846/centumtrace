import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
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
    const res = await prisma.user.updateMany({
      where: {
        id: userId,
      },
      data: updateUserDto,
    });

    if (res.count === 0) throw new NotFoundException('User not found');

    return {
      message: 'Profile updated successfully',
    };
  }

  async updatePassword(
    userId: string,
    currentPassword: string | undefined,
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

    // Existing password users must provide their current password.
    if (user.password) {
      if (!currentPassword) {
        throw new BadRequestException('Current password is required');
      }

      const isPasswordValid = await bcrypt.compare(
        currentPassword,
        user.password,
      );

      if (!isPasswordValid) {
        throw new UnauthorizedException('Current password is incorrect');
      }
    }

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
      success: true,
      message: user.password
        ? 'Password changed successfully'
        : 'Password set successfully',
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
      throw new BadRequestException('Current and new email must be different');

    const existingUser = await this.findByEmail(newEmailNormalized);
    if (existingUser && existingUser.id !== userId)
      throw new ConflictException('User with this email already exists');

    const now = new Date();

    const existingRequest = await prisma.emailChangeVerification.findFirst({
      where: {
        userId,
        status: {
          in: [EmailVerificationStatus.PENDING],
        },
      },
    });

    let resendCount = 0;

    if (existingRequest) {
      const timeSinceLastSent =
        new Date().getTime() - existingRequest.lastSentAt.getTime();

      // Enforce 60 sec cooldown
      if (timeSinceLastSent < 60000) {
        const remainingSeconds = Math.ceil((60_000 - timeSinceLastSent) / 1000);

        throw new BadRequestException(
          `Please wait ${remainingSeconds} seconds before requesting another OTP`,
        );
      }

      // Enforce the one-hour generation limit.
      const timeSinceCreated =
        now.getTime() - existingRequest.createdAt.getTime();

      if (
        timeSinceCreated < 60 * 60 * 1000 &&
        existingRequest.resendCount >= 4
      ) {
        const availableAt = new Date(
          existingRequest.createdAt.getTime() + 60 * 60 * 1000,
        );

        const remainingMinutes = Math.ceil(
          (availableAt.getTime() - now.getTime()) / 60_000,
        );

        throw new BadRequestException(
          `OTP request limit reached. Please try again in approximately ${remainingMinutes} minutes.`,
        );
      }

      // Reset resend count when the original one-hour window ends otw increment.
      resendCount =
        timeSinceCreated >= 60 * 60 * 1000
          ? 0
          : existingRequest.resendCount + 1;
    }

    const otp = crypto.randomInt(0, 1_000_000).toString().padStart(6, '0');
    const otpHash = await bcrypt.hash(otp, 10);
    const expiresAt = new Date(now.getTime() + 5 * 60 * 1000);

    let verificationRequest;

    if (existingRequest) {
      // Reuse the existing pending record
      verificationRequest = await prisma.emailChangeVerification.update({
        where: {
          id: existingRequest.id,
        },
        data: {
          newEmail: newEmailNormalized,
          otpHash,
          attempts: 0,
          resendCount,
          lastSentAt: now,
          expiresAt,
        },
      });
    } else {
      verificationRequest = await prisma.emailChangeVerification.create({
        data: {
          userId,
          newEmail: newEmailNormalized,
          otpHash,
          attempts: 0,
          resendCount: 0,
          lastSentAt: now,
          expiresAt,
        },
      });
    }

    try {
      //   await this.emailService.sendEmailChangeOtp(
      //   newEmailNormalized,
      //   otp,
      // );
      console.log('otp', otp);
    } catch (error) {
      // Avoid leaving an unsent OTP usable.
      await prisma.emailChangeVerification.updateMany({
        where: {
          id: verificationRequest.id,
          otpHash,
          status: EmailVerificationStatus.PENDING,
        },
        data: {
          expiresAt: now,
        },
      });

      throw new InternalServerErrorException(
        'Unable to send verification email. Please try again.',
      );
    }

    return {
      success: true,
      message: 'Verification OTP sent successfully',
      expiresIn: 300,
      resendAvailableIn: 60,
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

    if (!existingRequest)
      throw new BadRequestException(
        'No pending email verification request found',
      );

    const now = new Date();

    if (now >= existingRequest.expiresAt)
      throw new BadRequestException(
        'OTP has expired. Please request a new one.',
      );

    if (existingRequest.attempts >= 5) {
      throw new BadRequestException(
        'Maximum OTP attempts reached. Please request a new OTP.',
      );
    }

    // Validate OTP format.
    if (!/^\d{6}$/.test(otp)) {
      throw new BadRequestException('Invalid OTP');
    }

    const isOtpValid = await bcrypt.compare(otp, existingRequest.otpHash);

    if (!isOtpValid) {
      const nextAttempts = existingRequest.attempts + 1;

      await prisma.emailChangeVerification.updateMany({
        where: {
          id: existingRequest.id,
          status: EmailVerificationStatus.PENDING,
          attempts: existingRequest.attempts,
        },
        data: {
          attempts: {
            increment: 1,
          },
        },
      });

      if (nextAttempts >= 5) {
        throw new BadRequestException(
          'Maximum OTP attempts reached. Please request a new OTP.',
        );
      }
      throw new BadRequestException('Invalid OTP');
    }

    // Recheck email availability.
    const existingUser = await this.findByEmail(existingRequest.newEmail);

    if (existingUser && existingUser.id !== userId) {
      throw new ConflictException('This email address is already registered');
    }

    // Update user email and verification status atomically
    await prisma.$transaction(async (tx) => {
      const verificationUpdate = await tx.emailChangeVerification.updateMany({
        where: {
          id: existingRequest.id,
          status: EmailVerificationStatus.PENDING,
          otpHash: existingRequest.otpHash,
          attempts: existingRequest.attempts,
          expiresAt: {
            gt: new Date(),
          },
        },
        data: {
          status: EmailVerificationStatus.VERIFIED,
        },
      });

      if (verificationUpdate.count === 0)
        throw new BadRequestException(
          'OTP is no longer valid. Please request a new one.',
        );

      await tx.user.update({
        where: {
          id: userId,
        },
        data: {
          email: existingRequest.newEmail,
          emailVerifiedAt: new Date(),
        },
      });
    });

    return {
      success: true,
      message: 'Email verified successfully',
      email: existingRequest.newEmail,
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
        oauthAccounts: {
          select: {
            provider: true,
          },
        },
      },
    });

    if (!user) throw new NotFoundException('User not found');

    return {
      ...user,
      hasPassword: !!user.password,
      providers: user.oauthAccounts.map((account) => account.provider),
    };
  }
}
