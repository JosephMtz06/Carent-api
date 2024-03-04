import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { ConfigModule } from './config/config/config.module';

@Module({
  imports: [DatabaseModule, ConfigModule],
  controllers: [],
  providers: [],
})
export class ApiModule { }
