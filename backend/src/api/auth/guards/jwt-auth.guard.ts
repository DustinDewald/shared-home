import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtPayload } from "../types/auth.types";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";

export type AuthenticatedRequest = Request & {
  cookies?: Record<string, string>;
  user: {
    id: string;
    email: string;
    username: string;
  };
};

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = request.cookies?.access_token as string | undefined;

    if (!token) {
      throw new UnauthorizedException('Nicht eingeloggt.');
    }

    try {
      const payload = await this.jwtService.verifyAsync<JwtPayload>(token, {
        secret: this.configService.getOrThrow<string>('JWT_SECRET'),
      });

      request.user = {
        id: payload.sub,
        email:  payload.email,
        username: payload.username,
      };
    } catch {
      throw new UnauthorizedException('Ungültiges oder abgelaufenes Token.');
    }

    return true;
  }
}