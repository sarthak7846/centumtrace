import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, Profile } from 'passport-github2';

@Injectable()
export class GithubStrategy extends PassportStrategy(Strategy, 'github') {
  constructor(configService: ConfigService) {
    super({
      clientID: configService.getOrThrow<string>('GITHUB_OAUTH_CLIENT_ID'),
      clientSecret: configService.getOrThrow<string>(
        'GITHUB_OAUTH_CLIENT_SECRET',
      ),
      callbackURL: configService.getOrThrow<string>(
        'GITHUB_OAUTH_CALLBACK_URL',
      ),
      scope: ['user:email'],
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: Profile) {
    const verifiedEmail = profile.emails?.[0].value;

    if (!verifiedEmail) {
      throw new UnauthorizedException(
        'GitHub account does not have a verified primary email',
      );
    }

    return {
      provider: 'github',
      providerAccountId: profile.id,
      email: verifiedEmail,
      name: profile.displayName || profile.username,
      emailVerified: true
    };
  }
}
