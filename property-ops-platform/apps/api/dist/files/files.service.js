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
exports.FilesService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const crypto_1 = require("crypto");
const db_1 = require("../database/db");
let FilesService = class FilesService {
    configService;
    allowedMimeTypes = new Set(['image/png', 'image/jpeg', 'application/pdf']);
    constructor(configService) {
        this.configService = configService;
    }
    get maxFileSizeBytes() {
        return Number(this.configService.get('MAX_UPLOAD_SIZE_BYTES', '10485760'));
    }
    validate(file) {
        if (!file.originalname || !file.mimetype || typeof file.size !== 'number') {
            throw new Error('Invalid upload payload');
        }
        if (!this.allowedMimeTypes.has(file.mimetype)) {
            throw new Error('Unsupported file type');
        }
        if (file.size > this.maxFileSizeBytes) {
            throw new Error('File exceeds size limit');
        }
        return true;
    }
    buildMeta(file) {
        const safeName = (file.originalname ?? 'upload').replace(/[^a-zA-Z0-9._-]/g, '-');
        const storedName = `${Date.now()}-${(0, crypto_1.randomUUID)()}-${safeName}`;
        return {
            id: (0, crypto_1.randomUUID)(),
            originalName: safeName,
            storedName,
            mimeType: file.mimetype ?? 'application/octet-stream',
            sizeBytes: file.size ?? 0,
            storageKey: `uploads/${storedName}`,
        };
    }
    async persistMeta(meta, companyId, entityType, entityId, uploadedById) {
        await db_1.dbPool.query(`INSERT INTO attachments (id, company_id, entity_type, entity_id, uploaded_by_id, storage_key, file_name, mime_type, size_bytes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`, [meta.id, companyId, entityType, entityId, uploadedById ?? null, meta.storageKey, meta.originalName, meta.mimeType, meta.sizeBytes]);
    }
};
exports.FilesService = FilesService;
exports.FilesService = FilesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], FilesService);
//# sourceMappingURL=files.service.js.map