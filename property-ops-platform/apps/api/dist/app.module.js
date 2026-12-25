"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const health_controller_1 = require("./health.controller");
const auth_module_1 = require("./auth/auth.module");
const auth_middleware_1 = require("./auth/auth.middleware");
const tenants_module_1 = require("./tenants/tenants.module");
const users_module_1 = require("./users/users.module");
const audit_module_1 = require("./audit/audit.module");
const files_module_1 = require("./files/files.module");
const seed_module_1 = require("./database/seed.module");
const tenant_guard_1 = require("./shared/tenant-guard");
const rbac_guard_1 = require("./shared/rbac.guard");
const rbac_module_1 = require("./rbac/rbac.module");
const properties_module_1 = require("./properties/properties.module");
let AppModule = class AppModule {
    configure(consumer) {
        consumer.apply(auth_middleware_1.AuthMiddleware).forRoutes('*');
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true, envFilePath: ['.env.local', '.env'] }),
            auth_module_1.AuthModule,
            tenants_module_1.TenantsModule,
            users_module_1.UsersModule,
            audit_module_1.AuditModule,
            files_module_1.FilesModule,
            seed_module_1.SeedModule,
            rbac_module_1.RbacModule,
            properties_module_1.PropertiesModule,
        ],
        controllers: [health_controller_1.HealthController],
        providers: [
            {
                provide: core_1.APP_GUARD,
                useClass: tenant_guard_1.TenantGuard,
            },
            {
                provide: core_1.APP_GUARD,
                useClass: rbac_guard_1.RbacGuard,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map