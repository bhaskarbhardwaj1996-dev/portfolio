"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const supertest_1 = __importDefault(require("supertest"));
const app_module_1 = require("../app.module");
describe('real foundation', () => {
    let app;
    beforeAll(async () => {
        const moduleRef = await testing_1.Test.createTestingModule({ imports: [app_module_1.AppModule] }).compile();
        app = moduleRef.createNestApplication();
        await app.init();
    });
    afterAll(async () => {
        await app.close();
    });
    it('rejects unauthenticated requests to protected endpoints', async () => {
        const response = await (0, supertest_1.default)(app.getHttpServer()).get('/api/properties');
        expect(response.status).toBe(403);
    });
});
//# sourceMappingURL=foundation.e2e-spec.js.map