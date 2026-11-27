import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { DestinasiController } from './destinasi.controller.js';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'DESTINASI_SERVICE',
        transport: Transport.TCP,
        options: { host: 'service-destinasi', port: 5001 },
      },
    ]),
  ],
  controllers: [DestinasiController],
})
export class DestinasiGatewayModule {}