"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const config_1 = require("@nestjs/config");
const helmet_1 = __importDefault(require("helmet"));
function assertRequiredConfig(configService) {
    const databaseUrl = configService.get('DATABASE_URL');
    if (!databaseUrl) {
        throw new Error('DATABASE_URL is required to start the API');
    }
    const jwtSecret = configService.get('JWT_SECRET');
    if (!jwtSecret) {
        throw new Error('JWT_SECRET is required to start the API');
    }
}
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const configService = app.get(config_1.ConfigService);
    assertRequiredConfig(configService);
    app.enableCors({ origin: true, credentials: true });
    app.use((0, helmet_1.default)());
    app.setGlobalPrefix('api');
    const port = configService.get('PORT', 4000);
    await app.listen(port);
    console.log(`API listening on port ${port}`);
}
bootstrap();
//# sourceMappingURL=main.js.map