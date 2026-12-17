import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Profile, Strategy, VerifyCallback } from 'passport-google-oauth20';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(configService: ConfigService) {
    super({
      clientID: configService.getOrThrow('GOOGLE_OAUTH_CLIENT_ID'),
      clientSecret: configService.getOrThrow('GOOGLE_OAUTH_CLIENT_SECRET'),
      callbackURL: configService.getOrThrow('GOOGLE_OAUTH_CALLBACK_URL'),
      scope: ['email', 'profile']
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: Profile,
    done: VerifyCallback,
  ): Promise<any> {
    const { emails, _json, displayName } = profile;
    const email = emails?.[0].value;
    const emailVerfied = _json.email_verified === true;

    if (!email || !emailVerfied)
      throw new Error('Google account does not have a verified email');

    return {
      provider: 'google',
      profileAccountId: profile.id,
      email,
      name: displayName,
      emailVerfied
    };
  }
}
