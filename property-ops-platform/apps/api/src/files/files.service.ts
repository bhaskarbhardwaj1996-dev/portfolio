import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import { dbPool } from '../database/db';

export interface UploadedFileMeta {
  id: string;
  originalName: string;
  storedName: string;
  mimeType: string;
  sizeBytes: number;
  storageKey: string;
}

@Injectable()
export class FilesService {
  private readonly allowedMimeTypes = new Set(['image/png', 'image/jpeg', 'application/pdf']);

  constructor(private readonly configService: ConfigService) {}

  get maxFileSizeBytes() {
    return Number(this.configService.get<string>('MAX_UPLOAD_SIZE_BYTES', '10485760'));
  }

  validate(file: { originalname?: string; mimetype?: string; size?: number }) {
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

  buildMeta(file: { originalname?: string; mimetype?: string; size?: number }): UploadedFileMeta {
    const safeName = (file.originalname ?? 'upload').replace(/[^a-zA-Z0-9._-]/g, '-');
    const storedName = `${Date.now()}-${randomUUID()}-${safeName}`;

    return {
      id: randomUUID(),
      originalName: safeName,
      storedName,
      mimeType: file.mimetype ?? 'application/octet-stream',
      sizeBytes: file.size ?? 0,
      storageKey: `uploads/${storedName}`,
    };
  }

  async persistMeta(meta: UploadedFileMeta, companyId: string, entityType: string, entityId: string, uploadedById?: string) {
    await dbPool.query(
      `INSERT INTO attachments (id, company_id, entity_type, entity_id, uploaded_by_id, storage_key, file_name, mime_type, size_bytes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [meta.id, companyId, entityType, entityId, uploadedById ?? null, meta.storageKey, meta.originalName, meta.mimeType, meta.sizeBytes],
    );
  }
}
