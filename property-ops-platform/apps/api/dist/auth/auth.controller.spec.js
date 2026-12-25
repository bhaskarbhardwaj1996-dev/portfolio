"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const auth_controller_1 = require("./auth.controller");
const auth_service_1 = require("./auth.service");
describe('AuthController', () => {
    it('returns an access token for valid credentials', async () => {
        const authService = { login: jest.fn().mockResolvedValue({ accessToken: 'token', user: { id: '1' } }) };
        const module = await testing_1.Test.createTestingModule({
            controllers: [auth_controller_1.AuthController],
            providers: [{ provide: auth_service_1.AuthService, useValue: authService }],
        }).compile();
        const controller = module.get(auth_controller_1.AuthController);
        const result = await controller.login({ email: 'admin@horizon.example', password: 'ChangeMe123!' });
        expect(result).toMatchObject({ accessToken: 'token' });
        expect(authService.login).toHaveBeenCalled();
    });
});
//# sourceMappingURL=auth.controller.spec.js.map