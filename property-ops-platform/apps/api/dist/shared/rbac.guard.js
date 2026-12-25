"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RbacGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const rbac_service_1 = require("../rbac/rbac.service");
const rbac_decorator_1 = require("./rbac.decorator");
let RbacGuard = class RbacGuard {
    reflector;
    rbacService;
    constructor(reflector, rbacService) {
        this.reflector = reflector;
        this.rbacService = rbacService;
    }
    canActivate(context) {
        const metadata = this.reflector.getAllAndOverride(rbac_decorator_1.RBAC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (!metadata) {
            return true;
        }
        const req = context.switchToHttp().getRequest();
        if (!req.user) {
            return false;
        }
        const role = req.user.role;
        return this.rbacService.can(role, metadata.resource, metadata.action);
    }
};
exports.RbacGuard = RbacGuard;
exports.RbacGuard = RbacGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.Reflector, rbac_service_1.RbacService])
], RbacGuard);
//# sourceMappingURL=rbac.guard.js.map