import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() //Para no tener que importarlo en cada modulo
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
