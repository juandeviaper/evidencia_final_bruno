import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAspiranteDto } from './dto/create-aspirante.dto';
import { UpdateAspiranteDto } from './dto/update-aspirante.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AspirantesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createAspiranteDto: CreateAspiranteDto) {
    const data: any = createAspiranteDto;
    const aspirante = await this.prisma.aspirante.create({ data });
    return {
      success: true,
      message: `Aspirante ${aspirante.nombre} (usuarioId: ${aspirante.usuarioId ?? 'N/A'}) registrado con éxito`,
      aspirante,
    };
  }

  async findAll() {
    return this.prisma.aspirante.findMany();
  }

  async findOne(id: number) {
    const aspirante = await this.prisma.aspirante.findUnique({ where: { id } });
    if (!aspirante) {
      throw new NotFoundException(`Aspirante con id ${id} no encontrado`);
    }
    return aspirante;
  }

  async update(id: number, updateAspiranteDto: UpdateAspiranteDto) {
    const aspirante = await this.prisma.aspirante.findUnique({ where: { id } });
    if (!aspirante) {
      throw new NotFoundException(`Aspirante con id ${id} no encontrado`);
    }
    const data: any = updateAspiranteDto;
    const updated = await this.prisma.aspirante.update({ where: { id }, data });
    return {
      success: true,
      message: `Aspirante ${updated.nombre} (usuarioId: ${updated.usuarioId ?? 'N/A'}) actualizado con éxito`,
      aspirante: updated,
    };
  }

  async remove(id: number) {
    const aspirante = await this.prisma.aspirante.findUnique({ where: { id } });
    if (!aspirante) {
      throw new NotFoundException(`Aspirante con id ${id} no encontrado`);
    }
    await this.prisma.aspirante.delete({ where: { id } });
    return {
      success: true,
      message: `Aspirante ${aspirante.nombre} (usuarioId: ${aspirante.usuarioId ?? 'N/A'}) eliminado con éxito`,
      aspiranteId: id,
    };
  }
}
