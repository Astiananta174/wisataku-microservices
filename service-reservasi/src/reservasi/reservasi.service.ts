
import { Injectable } from '@nestjs/common';

@Injectable()
export class ReservasiService {
  getHello() {
    return {
      message: 'Service Reservasi berhasil terhubung',
      service: 'service-reservasi',
      status: 'aktif',
    };
  }
}