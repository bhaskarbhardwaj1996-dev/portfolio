import { Test } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  it('returns an access token for valid credentials', async () => {
    const authService = { login: jest.fn().mockResolvedValue({ accessToken: 'token', user: { id: '1' } }) };
    const module = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: authService }],
    }).compile();

    const controller = module.get(AuthController);
    const result = await controller.login({ email: 'admin@horizon.example', password: 'ChangeMe123!' });

    expect(result).toMatchObject({ accessToken: 'token' });
    expect(authService.login).toHaveBeenCalled();
  });
});
