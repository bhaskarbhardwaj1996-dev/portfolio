import { FilesService } from './files.service';
type UploadedFileShape = {
    originalname?: string;
    mimetype?: string;
    size?: number;
};
export declare class FilesController {
    private readonly filesService;
    constructor(filesService: FilesService);
    uploadFile(req: any, file: UploadedFileShape): Promise<{
        message: string;
        file: import("./files.service").UploadedFileMeta;
    }>;
}
export {};
//# sourceMappingURL=files.controller.d.ts.map