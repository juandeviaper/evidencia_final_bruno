import { Injectable } from '@nestjs/common';
import { CreateMarcaDto } from './dto/create-marca.dto';
import { UpdateMarcaDto } from './dto/update-marca.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class MarcasService {


  constructor ( 

    private servicio: PrismaService

  ){}
 

  create(createMarcaDto: CreateMarcaDto) {
    return 'This action adds a new marca';
  }

  findAll() {
    return this.servicio.marcas.findMany();
  }

  findOne(id: number) {
    return this.servicio.marcas.findFirst({
      where: { id : id}
    });
  }

  update(id: number, updateMarcaDto: UpdateMarcaDto) {
    return this.servicio.marcas.update({
      where: { id },
      data: updateMarcaDto
    });
  }

  remove(id: number) {
    return this.servicio.marcas.delete({
      where: { id }
    });
  }
}
