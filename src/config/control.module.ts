import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EncryptService } from './services/encrypt/encrypt.service';
import { EncryptController } from './controllers/encrypt/encrypt.controller';
import { ConfigService } from './services/config.service';

//Local Import
import { Config } from './entities/config.entity';
import { ControlEncrypts } from './entities/encrypt.entity';
import { ConfigController } from './controllers/config.controller';

@Module({
    imports: [TypeOrmModule.forFeature([ControlEncrypts, Config])],
    providers: [EncryptService, ConfigService],
    controllers: [EncryptController, ConfigController]
})
export class ControlModule { }

