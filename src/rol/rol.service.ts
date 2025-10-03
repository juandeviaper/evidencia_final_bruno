import { Injectable } from '@nestjs/common';
import { CreateRolDto } from './dto/create-rol.dto';
import { UpdateRolDto } from './dto/update-rol.dto';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RolService {
  constructor(private prisma: PrismaService) {}

  async create(createRolDto: CreateRolDto) {
    return this.prisma.rol.create({ data: createRolDto });
  }

  async findAll() {
    return this.prisma.rol.findMany();
  }

  async findOne(id: number) {
    return this.prisma.rol.findUnique({ where: { id } });
  }

  async update(id: number, updateRolDto: UpdateRolDto) {
    return this.prisma.rol.update({ where: { id }, data: updateRolDto });
  }

  async remove(id: number) {
    return this.prisma.rol.delete({ where: { id } });
  }
}
