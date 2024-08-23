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
import { ReportsService } from './services/reports/reports.service';
import { ReportsController } from './controllers/reports/reports.controller';
import { ControlReportsType } from './entities/reports-type.entity';
import { NivelsPositionController } from './controllers/nivels-position/nivels-position.controller';
import { StatusController } from './controllers/status/status.controller';

@Module({
    imports: [TypeOrmModule.forFeature([
        ControlEncrypts,
        Config,
        ControlStatus,
        ControlNivelsPosition,
        ControlReportsType
    ])],
    providers: [EncryptService, ConfigService, StatusService, NivelsPositionService, ReportsService],
    controllers: [EncryptController, ConfigController, ReportsController, NivelsPositionController, StatusController],
    exports: [StatusService, NivelsPositionService, EncryptService]
})
export class ControlModule { }

