"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RbacService = void 0;
const common_1 = require("@nestjs/common");
let RbacService = class RbacService {
    can(role, resource, action, context) {
        const permissions = {
            super_admin: ['create', 'view', 'update', 'delete', 'assign', 'close', 'approve', 'upload'],
            company_admin: ['create', 'view', 'update', 'assign', 'approve', 'upload'],
            central_operations_head: ['view', 'assign', 'close', 'update', 'upload'],
            property_manager: ['create', 'view', 'update', 'assign', 'close', 'upload'],
            site_supervisor: ['create', 'view', 'update', 'close', 'upload'],
            helpdesk_executive: ['create', 'view', 'assign', 'upload'],
            maintenance_lead: ['create', 'view', 'update', 'assign', 'approve', 'upload'],
            technician: ['view', 'update', 'upload'],
            vendor: ['view', 'upload'],
            resident: ['create', 'view', 'upload'],
            auditor: ['view'],
        };
        const allowedActions = permissions[role] ?? [];
        return allowedActions.includes(action);
    }
};
exports.RbacService = RbacService;
exports.RbacService = RbacService = __decorate([
    (0, common_1.Injectable)()
], RbacService);
//# sourceMappingURL=rbac.service.js.map