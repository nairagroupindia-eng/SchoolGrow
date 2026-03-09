import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  login(email: string, role: string, tenantId: string) {
    const payload = { sub: email, role, tenantId };
    return {
      accessToken: this.jwtService.sign(payload, { expiresIn: '15m' }),
      refreshToken: this.jwtService.sign(payload, { expiresIn: '7d' })
    };
  }

  refresh(refreshToken: string) {
    const payload = this.jwtService.verify(refreshToken);
    return { accessToken: this.jwtService.sign(payload, { expiresIn: '15m' }) };
  }
}
