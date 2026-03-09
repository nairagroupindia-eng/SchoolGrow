import { JwtService } from '@nestjs/jwt';
import { AuthService } from '../src/modules/auth/auth.service';

describe('AuthService', () => {
  it('issues access and refresh tokens', () => {
    const service = new AuthService(new JwtService({ secret: 'test-secret' }));
    const result = service.login('admin@school.com', 'School Admin', 'tenant-1');
    expect(result.accessToken).toBeDefined();
    expect(result.refreshToken).toBeDefined();
  });
});
