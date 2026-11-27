
import { Module } from '@nestjs/common';
import { ReservasiController } from './reservasi/reservasi.controller.js';
import { ReservasiService } from './reservasi/reservasi.service.js';

@Module({
  controllers: [ReservasiController],
  providers: [ReservasiService],
})
export class AppModule {}
