import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { AspirantesService } from './aspirantes.service';
import { CreateAspiranteDto } from './dto/create-aspirante.dto';
import { UpdateAspiranteDto } from './dto/update-aspirante.dto';

@Controller('aspirantes')
export class AspirantesController {
  constructor(private readonly aspirantesService: AspirantesService) {}

  @Post()
  async create(@Body() createAspiranteDto: CreateAspiranteDto) {
    return this.aspirantesService.create(createAspiranteDto);
  }

  @Get()
  async findAll() {
    return this.aspirantesService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.aspirantesService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateAspiranteDto: UpdateAspiranteDto) {
    return this.aspirantesService.update(id, updateAspiranteDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.aspirantesService.remove(id);
  }
}
