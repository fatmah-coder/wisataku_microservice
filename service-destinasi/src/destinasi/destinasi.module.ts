
import { Module } from '@nestjs/common';
import { DestinasiService } from './destinasi.service.js';
import { DestinasiController } from './destinasi.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [DestinasiController],
  providers: [DestinasiService],
})
export class DestinasiModule {}
