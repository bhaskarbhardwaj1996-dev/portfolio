import { Controller, Post, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '../auth/auth.guard';
import { FilesService } from './files.service';

type UploadedFileShape = {
  originalname?: string;
  mimetype?: string;
  size?: number;
};

@Controller('files')
@UseGuards(AuthGuard)
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(@Req() req: any, @UploadedFile() file: UploadedFileShape) {
    this.filesService.validate(file);
    const meta = this.filesService.buildMeta(file);
    await this.filesService.persistMeta(meta, req.user?.companyId, 'property', '00000000-0000-0000-0000-000000000000', req.user?.id);
    return {
      message: 'upload accepted',
      file: meta,
    };
  }
}
