"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequireRbac = exports.RBAC_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.RBAC_KEY = 'rbac';
const RequireRbac = (resource, action) => (0, common_1.SetMetadata)(exports.RBAC_KEY, { resource, action });
exports.RequireRbac = RequireRbac;
//# sourceMappingURL=rbac.decorator.js.map