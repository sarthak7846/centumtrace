import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  Res,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './local-auth.guard';
import { SignupDto } from './signup.dto';
import { Public } from './public.decorator';
import { User } from '@centumtrace/db';
import { AuthGuard } from '@nestjs/passport';
import { OAuthProfile } from './types/oauth-profile.type';
import { ConfigService } from '@nestjs/config';
import { Response } from 'express';

@Controller('auth')
@Public()
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {}

  @Post('signup')
  async signup(@Body() signupDto: SignupDto) {
    const res = await this.authService.signup(signupDto);
    return res;
  }

  @UseGuards(LocalAuthGuard)
  @Post('login')
  login(@Request() req: { user: User }) {
    return this.authService.login(req.user);
  }

  @Get('google')
  @UseGuards(AuthGuard('google'))
  googleLogin() {}

  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  async googleCallback(
    @Request() req: { user: OAuthProfile },
    @Res() res: Response,
  ) {
    const code = await this.authService.handleOAuthLogin(req.user);
    const frontendUrl = this.configService.getOrThrow<string>('FRONTEND_URL');

    return res.redirect(
      `${frontendUrl}/api/auth/callback?code=${encodeURIComponent(code)}`,
    );
  }

  @Get('github')
  @UseGuards(AuthGuard('github'))
  githubLogin() {}

  @Get('github/callback')
  @UseGuards(AuthGuard('github'))
  async githubCallback(
    @Request() req: { user: OAuthProfile },
    @Res() res: Response,
  ) {
    const code = await this.authService.handleOAuthLogin(req.user);
    const frontendUrl = this.configService.getOrThrow<string>('FRONTEND_URL');

    return res.redirect(
      `${frontendUrl}/api/auth/callback?code=${encodeURIComponent(code)}`,
    );
  }

  @Post('oauth/exchange')
  async exchangeOAuthCode(@Body('code') code: string) {
    return this.authService.exchangeOAuthCode(code);
  }
}
