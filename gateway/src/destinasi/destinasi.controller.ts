
import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

type CreateDestinasiPayload = {
  nama: string;
  kategori: string;
  lokasi?: string;
  hargaTiket: number;
};

type UpdateDestinasiPayload = Partial<CreateDestinasiPayload>;

@Controller('destinasi')
export class DestinasiController {
  constructor(
    @Inject('DESTINASI_SERVICE')
    private readonly destinasiClient: ClientProxy,

    @Inject('RESERVASI_SERVICE')
    private readonly reservasiClient: ClientProxy,
  ) {}

  @Get()
  findAll(@Query('kategori') kategori?: string) {
    return this.destinasiClient.send<unknown, { kategori?: string }>(
      'destinasi.findAll',
      { kategori },
    );
  }

  @Get(':id/lengkap')
  async findLengkap(@Param('id', ParseIntPipe) id: number) {
    const [destinasi, reservasi] = await Promise.all([
      firstValueFrom(
        this.destinasiClient.send<Record<string, unknown>, number>(
          'destinasi.findOne',
          id,
        ),
      ),
      firstValueFrom(
        this.reservasiClient.send<unknown, number>(
          'reservasi.findByDestinasi',
          id,
        ),
      ),
    ]);

    return {
      ...destinasi,
      reservasi,
    };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.destinasiClient.send<unknown, number>(
      'destinasi.findOne',
      id,
    );
  }

  @Post()
  create(@Body() dto: CreateDestinasiPayload) {
    return this.destinasiClient.send<unknown, CreateDestinasiPayload>(
      'destinasi.create',
      dto,
    );
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateDestinasiPayload,
  ) {
    return this.destinasiClient.send<
      unknown,
      { id: number; dto: UpdateDestinasiPayload }
    >('destinasi.update', { id, dto });
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.destinasiClient.send<unknown, number>(
      'destinasi.remove',
      id,
    );
  }
}
