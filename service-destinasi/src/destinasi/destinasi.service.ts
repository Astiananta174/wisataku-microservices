import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDestinasiDto } from './dto/create-destinasi.dto';
import { UpdateDestinasiDto } from './dto/update-destinasi.dto';

@Injectable()
export class DestinasiService {
  constructor(private prisma: PrismaService) {}

  async findAll(kategori?: string) {
    return this.prisma.destinasi.findMany({
      where: kategori ? { kategori } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const destinasi = await this.prisma.destinasi.findUnique({
      where: { id },
    });

    if (!destinasi) {
      throw new RpcException({
        statusCode: 404,
        message: `Destinasi dengan id ${id} tidak ditemukan`,
      });
    }

    return destinasi;
  }

  // Mengambil ulasan berdasarkan ID destinasi
  async findUlasanByDestinasi(id: number) {
    await this.findOne(id);

    return this.prisma.ulasan.findMany({
      where: { destinasiId: id },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(dto: CreateDestinasiDto) {
    return this.prisma.destinasi.create({
      data: dto,
    });
  }

  async update(id: number, dto: UpdateDestinasiDto) {
    await this.findOne(id);

    return this.prisma.destinasi.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.destinasi.delete({
      where: { id },
    });

    return {
      message: 'Destinasi berhasil dihapus',
    };
  }
}