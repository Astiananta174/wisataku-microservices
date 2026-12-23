
import { Controller, Get, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Reservasi')
@Controller('reservasi')
export class ReservasiController {
  constructor(
    @Inject('RESERVASI_SERVICE')
    private readonly reservasiClient: ClientProxy,
  ) {}

  @Get('hello')
  @ApiOperation({
    summary: 'Menguji koneksi ke Service Reservasi',
  })
  @ApiResponse({
    status: 200,
    description: 'Service Reservasi berhasil terhubung',
  })
  async getHello() {
    return firstValueFrom(
      this.reservasiClient.send('reservasi.hello', {}),
    );
  }
}