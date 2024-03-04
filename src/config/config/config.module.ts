import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

//Local Import
import Config from '../entities/config.entity';
import ControlEncrypts from '../entities/encrypt.entity';

@Module({
    exports: [TypeOrmModule.forFeature([Config, ControlEncrypts])]
})
export class ConfigModule { }
