import { Module } from '@nestjs/common';
import { AspirantesService } from './aspirantes.service';
import { AspirantesController } from './aspirantes.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [AspirantesController],
  providers: [AspirantesService],
})
export class AspirantesModule {}
