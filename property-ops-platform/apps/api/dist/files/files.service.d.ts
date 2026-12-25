import { ConfigService } from '@nestjs/config';
export interface UploadedFileMeta {
    id: string;
    originalName: string;
    storedName: string;
    mimeType: string;
    sizeBytes: number;
    storageKey: string;
}
export declare class FilesService {
    private readonly configService;
    private readonly allowedMimeTypes;
    constructor(configService: ConfigService);
    get maxFileSizeBytes(): number;
    validate(file: {
        originalname?: string;
        mimetype?: string;
        size?: number;
    }): boolean;
    buildMeta(file: {
        originalname?: string;
        mimetype?: string;
        size?: number;
    }): UploadedFileMeta;
    persistMeta(meta: UploadedFileMeta, companyId: string, entityType: string, entityId: string, uploadedById?: string): Promise<void>;
}
//# sourceMappingURL=files.service.d.ts.map