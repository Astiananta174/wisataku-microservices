import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { DestinasiService } from './destinasi.service';

@Controller()
export class DestinasiController {
  constructor(
    private readonly destinasiService: DestinasiService,
  ) {}

  // Mengambil seluruh data destinasi
  @MessagePattern('destinasi.findAll')
  findAll(@Payload() data: { kategori?: string }) {
    return this.destinasiService.findAll(data?.kategori);
  }

  // Mengambil detail destinasi berdasarkan ID
  @MessagePattern('destinasi.findOne')
  findOne(@Payload() id: number) {
    return this.destinasiService.findOne(Number(id));
  }

  // Mengambil ulasan berdasarkan ID destinasi
  @MessagePattern('destinasi.findUlasan')
  findUlasan(@Payload() id: number) {
    return this.destinasiService.findUlasanByDestinasi(Number(id));
  }
}