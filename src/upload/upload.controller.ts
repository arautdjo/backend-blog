import {
  Controller,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { storage, limits, fileFilter } from './upload.config';
import { FileInterceptor } from '@nestjs/platform-express';
import { UploadService } from './upload.service';

@Controller('upload')
export class UploadController {
  constructor(private readonly uploadServide: UploadService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file', { storage, limits, fileFilter }))
  uploadFIle(@UploadedFile() file: Express.Multer.File) {
    // throw new Error('eeeita bagaçeira... error flaggg');
    console.log('KOLE KOLE KOLE');
    console.log(file);
    console.log('KOLE KOLE KOLE');
    return this.uploadServide.handleUpload(file);
  }
}
