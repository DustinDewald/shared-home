import { ConflictException, Injectable, UnauthorizedException } from "@nestjs/common";
import { UsersService } from "../users/users.service";
import { JwtService } from "@nestjs/jwt";
import { RegisterDto } from "./dto/register.dto";
import * as bcrypt from 'bcrypt';
import { LoginDto } from "./dto/login.dto";
import { AuthServiceResult } from "./types/auth.types";

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthServiceResult> {
    const normalizedEmail = dto.email.toLowerCase().trim();
    const normalizedUsername = dto.username.toLowerCase().trim();
    const existingUser = await this.usersService.findByEmailOrUsername(normalizedEmail, normalizedUsername);

    if (existingUser) {
      if (existingUser.email === normalizedEmail) {
        throw new ConflictException('Diese E-Mail-Adresse wird bereits verwendet.');
      }
      throw new ConflictException('Dieser Benutzername ist bereits vergeben.');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const newUser = await this.usersService.create({
      username: normalizedUsername,
      email: normalizedEmail,
      passwordHash,
    });

    const payload = {
      sub: newUser.id,
      email: newUser.email,
      username: newUser.username,
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      accessToken,
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
      },
    };
  }

  async login(dto: LoginDto): Promise<AuthServiceResult> {
    const normalizedEmail = dto.email.toLowerCase().trim();
    const user = await this.usersService.findEmailWithPassword(normalizedEmail);

    if (!user || !bcrypt.compare(dto.password, user.passwordHash)) {
      throw new UnauthorizedException('E-Mail oder Passwort ist falsch.');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      username: user.username,
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
      }
    };
  }
}