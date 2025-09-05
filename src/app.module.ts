import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { LogsModule } from './logs/logs.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST ?? '127.0.0.1',
        port: +(process.env.REDIS_PORT ?? 6379),
      },
      defaultJobOptions: {
        attempts: 5,
        backoff: { type: 'exponential', delay: 1000 },
        removeOnComplete: 1000,
        removeOnFail: false,
      },
    }),
    LogsModule,
    PrismaModule,
  ],
})
export class AppModule {}
