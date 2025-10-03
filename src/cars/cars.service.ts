
import { Injectable } from '@nestjs/common';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CarsService {

  constructor(private prismaService: PrismaService) {}
  create(carDto: CreateCarDto) {
    return this.prismaService.carros.create({data: {
      modelo: carDto.modelo,
      fecha_fabricacion: new Date(carDto.fecha_fabricacion),
      disponible: carDto.disponible,
      precio: carDto.precio,
      marcaId: carDto.marcaId
    }});
  }

  findAll() {
    return `This action returns all cars`;
  }

  findOne(id: number) {
    return `This action returns a #${id} car`;
  }

  update(id: number, updateCarDto: UpdateCarDto) {
    return `This action updates a #${id} car`;
  }

  remove(id: number) {
    return `This action removes a #${id} car`;
  }
}
