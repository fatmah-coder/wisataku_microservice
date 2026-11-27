
import { Module } from '@nestjs/common';
import { DestinasiModule } from './destinasi/destinasi.module.js';
import { PrismaModule } from './prisma/prisma.module.js';

@Module({
  imports: [
    PrismaModule,
    DestinasiModule,
  ],
})
export class AppModule {}
