import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LogsErrors } from './entities/database/errors/errors.entity';
import { LogsActions } from './entities/database/actions/actions.entity';
import { Logs } from './entities/database/logs.entity';
import { UsersModule } from 'src/users/users.module';
import { ActionsService } from './services/actions/actions.service';
import { ErrorsService } from './services/errors/errors.service';
import { LogsService } from './services/logs.service';
import { LogsController } from './controllers/logs.controller';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            LogsErrors,
            LogsActions,
            Logs
        ]),
        UsersModule
    ],
    providers: [ActionsService, ErrorsService, LogsService],
    exports: [LogsService, ErrorsService],
    controllers: [LogsController]
})
export class CarentLogsModule { }
