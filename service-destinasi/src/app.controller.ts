import {
  Controller,
  Get,
  Inject,
  Query,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import {
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Destinasi')
@Controller('destinasi')
export class AppController {
  constructor(
    @Inject('DESTINASI_SERVICE')
    private readonly destinasiClient: ClientProxy,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Mengambil seluruh data destinasi',
    description:
      'Mengambil daftar destinasi wisata melalui komunikasi TCP ke Service Destinasi.',
  })
  @ApiQuery({
    name: 'kategori',
    required: false,
    description: 'Filter berdasarkan kategori destinasi wisata',
  })
  @ApiResponse({
    status: 200,
    description: 'Berhasil mengambil daftar destinasi',
  })
  async findAll(@Query('kategori') kategori?: string) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.findAll', { kategori }),
    );
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Mengambil detail destinasi berdasarkan ID',
    description:
      'Mengambil detail satu destinasi melalui komunikasi TCP ke Service Destinasi.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID destinasi yang ingin ditampilkan',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Berhasil mengambil detail destinasi',
  })
  @ApiResponse({
    status: 404,
    description: 'Destinasi tidak ditemukan',
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return firstValueFrom(
      this.destinasiClient.send('destinasi.findOne', id),
    );
  }
}
