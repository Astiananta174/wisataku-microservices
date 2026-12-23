import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ReservasiController } from './reservasi.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'DESTINASI_SERVICE',
        transport: Transport.TCP,
        options: {
          host: 'localhost',
          port: 5001,
        },
      },
      {
        name: 'RESERVASI_SERVICE',
        transport: Transport.TCP,
        options: {
          host: '127.0.0.1',
          port: 5003,
        },
      },
    ]),
  ],
  controllers: [AppController, ReservasiController],
  providers: [AppService],
})
export class AppModule {}