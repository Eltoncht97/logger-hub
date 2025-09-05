import { Injectable, OnModuleInit } from '@nestjs/common';
// Use the generated Prisma client output configured in prisma/schema.prisma
import { PrismaClient } from '../../generated/prisma';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
  }
}
