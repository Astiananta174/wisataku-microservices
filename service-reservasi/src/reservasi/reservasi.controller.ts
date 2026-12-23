
import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { ReservasiService } from './reservasi.service';

@Controller()
export class ReservasiController {
  constructor(
    private readonly reservasiService: ReservasiService,
  ) {}

  @MessagePattern('reservasi.hello')
  getHello() {
    return this.reservasiService.getHello();
  }
}