import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import jwt from 'jsonwebtoken';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      return null;
    }

    const configuredPassword = this.configService.get<string>('INITIAL_DEMO_PASSWORD');
    if (!configuredPassword || password !== configuredPassword) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      role: user.role,
      companyId: user.companyId,
    };
  }

  async login(email: string, password: string) {
    const user = await this.validateUser(email, password);
    if (!user) {
      return null;
    }

    const token = jwt.sign(
      { sub: user.id, role: user.role, companyId: user.companyId },
      this.configService.get<string>('JWT_SECRET', 'dev-secret'),
      { expiresIn: '1h' },
    );

    return {
      accessToken: token,
      user,
    };
  }
}
