
import { Controller } from '@nestjs/common';
import {
  MessagePattern,
  Payload,
} from '@nestjs/microservices';
import { ReservasiService } from './reservasi.service.js';

@Controller()
export class ReservasiController {
  constructor(
    private readonly reservasiService: ReservasiService,
  ) {}

  @MessagePattern('reservasi.findAll')
  findAll(@Payload() data: { destinasiId?: number }) {
    return this.reservasiService.findAll(data?.destinasiId);
  }

  @MessagePattern('reservasi.findByDestinasi')
  findByDestinasi(@Payload() destinasiId: number) {
    return this.reservasiService.findByDestinasi(destinasiId);
  }
}
