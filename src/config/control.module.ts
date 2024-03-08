import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

//Local Import
import { EncryptService } from './services/encrypt/encrypt.service';
import { EncryptController } from './controllers/encrypt/encrypt.controller';
import { ControlEncrypts } from './entities/encrypt.entity';
import { ConfigService } from './services/config.service';
import { ConfigController } from './controllers/config.controller';
import { Config } from './entities/config.entity';
import { ControlStatus } from './entities/status.entity';
import { ControlNivelsPosition } from './entities/nivel-position.entity';
import { StatusService } from './services/status/status.service';
import { NivelsPositionService } from './services/nivels-position/nivels-position.service';

@Module({
    imports: [TypeOrmModule.forFeature([
        ControlEncrypts,
        Config,
        ControlStatus,
        ControlNivelsPosition,
    ])],
    providers: [EncryptService, ConfigService, StatusService, NivelsPositionService],
    controllers: [EncryptController, ConfigController],
    exports: [StatusService, NivelsPositionService, EncryptService]
})
export class ControlModule { }

