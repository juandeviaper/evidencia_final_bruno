import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { CarsModule } from './cars/cars.module';
import { EmpresasModule } from './empresas/empresas.module';
import { AspirantesModule } from './aspirantes/aspirantes.module';
import { PrismaModule } from './prisma/prisma.module';
import { MarcasModule } from './marcas/marcas.module';
import { RolModule } from './rol/rol.module';

@Module({
  imports: [CarsModule, EmpresasModule, AspirantesModule, PrismaModule, MarcasModule, RolModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
