import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { SignupDto } from './signup.dto';
import { OrganizationService } from 'src/organization/organization.service';
import { MembershipService } from 'src/membership/membership.service';
import { prisma, User } from '@centumtrace/db';
import { createHash, randomBytes } from 'crypto';
import { OAuthProfile } from './types/oauth-profile.type';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private readonly jwtService: JwtService,
    private organizationService: OrganizationService,
    private membershipService: MembershipService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.userService.findByEmail(email);

    if (!user || !user.password) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    return isPasswordValid ? user : null;
  }

  login(user: User) {
    const payload = {
      email: user.email,
      sub: user.id,
    };

    return {
      access_token: this.jwtService.sign(payload, { expiresIn: '15d' }),
    };
  }

  async signup(signupDto: SignupDto) {
    const { email, name, password } = signupDto;

    try {
      const user = await this.userService.findByEmail(email);

      if (user) {
        throw new BadRequestException('User already exists');
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = await this.userService.createUser({
        email,
        name,
        password: hashedPassword,
      });

      // Create a new organization for user and a membership associated with that org
      const org = await this.organizationService.createOrganization(
        `${name}'s organization`,
        'New Org',
      );

      await this.membershipService.createMembership(
        newUser.id,
        org.id,
        'OWNER',
      );

      return {
        status: 'success',
        data: newUser,
        org,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  private async resolveOAuthUser(profile: OAuthProfile) {
    const {
      provider,
      profileAccountId,
      providerAccountId,
      email,
      name,
      emailVerified,
    } = profile;

    if (!email || !emailVerified) {
      throw new BadRequestException(
        'A verified email address is required for OAuth login',
      );
    }

    const existingAccount = await prisma.oAuthAccount.findUnique({
      where: {
        provider_providerAccountId: {
          provider: profile.provider,
          providerAccountId: profileAccountId ?? providerAccountId,
        },
      },
      include: {
        user: true,
      },
    });

    if (existingAccount) return existingAccount.user;

    let user = await this.userService.findByEmail(email);

    if (user) {
      await prisma.oAuthAccount.create({
        data: {
          userId: user.id,
          provider,
          providerAccountId: profileAccountId ?? providerAccountId,
        },
      });

      return user;
    }

    user = await this.userService.createUser({
      email,
      name,
    });

    // Create a new organization for user and a membership associated with that org
    const org = await this.organizationService.createOrganization(
      `${name}'s organization`,
      'New Org',
    );

    await this.membershipService.createMembership(user.id, org.id, 'OWNER');

    await prisma.oAuthAccount.create({
      data: {
        userId: user.id,
        provider,
        providerAccountId: profileAccountId ?? providerAccountId,
      },
    });

    return user;
  }

  async handleOAuthLogin(profile: OAuthProfile) {
    console.log(profile);
    const user = await this.resolveOAuthUser(profile);

    const rawCode = randomBytes(32).toString('hex');
    const codeHash = createHash('sha256').update(rawCode).digest('hex');

    await prisma.oAuthLoginCode.create({
      data: {
        codeHash,
        userId: user.id,
        expiresAt: new Date(Date.now() + 60 * 1000),
      },
    });

    return rawCode;
  }

  async exchangeOAuthCode(code: string) {
    if (!code) {
      throw new BadRequestException('Authorization code is required');
    }

    const codeHash = createHash('sha256').update(code).digest('hex');

    const now = new Date();
    const loginCode = await prisma.oAuthLoginCode.findUnique({
      where: { codeHash },
    });

    if (!loginCode || loginCode.usedAt || loginCode.expiresAt <= now) {
      throw new UnauthorizedException('Invalid or expired authorization code');
    }

    const result = await prisma.oAuthLoginCode.updateMany({
      where: {
        id: loginCode.id,
        usedAt: null,
        expiresAt: { gt: now },
      },
      data: {
        usedAt: now,
      },
    });

    if (result.count !== 1) {
      throw new UnauthorizedException('Invalid or expired authorization code');
    }

    const user = await this.userService.getUserById(loginCode.userId);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return this.login(user);
  }
}
