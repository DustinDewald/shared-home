import { Controller, Post, Get, Body, Res, Req, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';import { AuthService } from "./auth.service";
import { RegisterDto } from "./dto/register.dto";
import type { Response } from 'express';
import { LoginDto } from './dto/login.dto';
import { AuthHttpResponse } from './types/auth.types';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import type { AuthenticatedRequest } from './guards/jwt-auth.guard'

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * Registers a new user account and immediately logs them in by issuing a JWT
   * stored inside an `HttpOnly` cookie (`Set-Cookie` header).
   *
   * Uses `@Res({ passthrough: true })` to access the underlying Express response
   * for setting the cookie while letting NestJS handle the JSON response serialization.
   *
   * @param dto - Validated registration payload containing username, email, and password.
   * @param res - Express response object with passthrough enabled to attach the auth cookie.
   * @returns Confirmation message along with the newly created user's public profile data.
   */
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(
    @Body() dto: RegisterDto, 
    @Res({ passthrough: true }) res: Response,
  ): Promise<AuthHttpResponse> {
    const {accessToken, user} = await this.authService.register(dto);

    res.cookie('access_token', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 24,
    });

    return {
      message: 'Registrierung erfolgreich.',
      user,
    }
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() dto: LoginDto,
    @Res({ passthrough : true}) res: Response,
  ): Promise<AuthHttpResponse> {
    const {accessToken, user} = await this.authService.login(dto);

    res.cookie('access_token', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 24,
    })

    return {
      message: 'Login erfolgreich.',
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
      }
    };
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  async logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('access_token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });

    return { message: 'Erfolgreich ausgeloggt.' };
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getProfile(@Req() req: AuthenticatedRequest) {
    return req.user;
  }
}