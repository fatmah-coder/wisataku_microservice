
import { Injectable } from '@nestjs/common';

@Injectable()
export class ReservasiService {
  private reservasi = [
    {
      id: 1,
      destinasiId: 1,
      namaPemesan: 'Fatmah',
      jumlahOrang: 2,
      status: 'Menunggu',
    },
  ];

  findAll(destinasiId?: number) {
    if (destinasiId) {
      return this.reservasi.filter(
        (item) => item.destinasiId === destinasiId,
      );
    }

    return this.reservasi;
  }

  findByDestinasi(destinasiId: number) {
    return this.reservasi.filter(
      (item) => item.destinasiId === destinasiId,
    );
  }
}
