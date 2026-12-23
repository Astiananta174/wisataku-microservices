import {
  Controller,
  Get,
  Inject,
  Query,
  Param,
  ParseIntPipe,
  NotFoundException,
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
  @ApiOperation({ summary: 'Mengambil seluruh data destinasi' })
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

  // Mengambil detail destinasi berdasarkan ID
  @Get(':id')
  @ApiOperation({ summary: 'Mengambil detail destinasi berdasarkan ID' })
  @ApiParam({ name: 'id', description: 'ID destinasi', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Berhasil mengambil detail destinasi',
  })
  @ApiResponse({
    status: 404,
    description: 'Destinasi tidak ditemukan',
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    try {
      return await firstValueFrom(
        this.destinasiClient.send('destinasi.findOne', id),
      );
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'statusCode' in error &&
        error.statusCode === 404
      ) {
        const message =
          'message' in error && typeof error.message === 'string'
            ? error.message
            : 'Destinasi tidak ditemukan';

        throw new NotFoundException(message);
      }

      throw error;
    }
  }

  // Menggabungkan data destinasi dan ulasan
  @Get(':id/lengkap')
  @ApiOperation({
    summary: 'Mengambil data destinasi beserta ulasannya',
  })
  @ApiParam({
    name: 'id',
    description: 'ID destinasi',
    example: 2,
  })
  @ApiResponse({
    status: 200,
    description: 'Berhasil mengambil data destinasi dan ulasan',
  })
  @ApiResponse({
    status: 404,
    description: 'Destinasi tidak ditemukan',
  })
  async getDestinasiLengkap(
    @Param('id', ParseIntPipe) id: number,
  ) {
    try {
      const [destinasi, ulasan] = await Promise.all([
        firstValueFrom(
          this.destinasiClient.send('destinasi.findOne', id),
        ),
        firstValueFrom(
          this.destinasiClient.send('destinasi.findUlasan', id),
        ),
      ]);

      return {
        ...destinasi,
        ulasanTerbaru: ulasan,
      };
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'statusCode' in error &&
        error.statusCode === 404
      ) {
        const message =
          'message' in error && typeof error.message === 'string'
            ? error.message
            : 'Destinasi tidak ditemukan';

        throw new NotFoundException(message);
      }

      throw error;
    }
  }
}