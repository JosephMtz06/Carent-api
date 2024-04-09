import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { LogsService } from '../services/logs.service';
import { ErrorsService } from '../services/errors/errors.service';
import { CreateLog } from '../entities/api/logs-request.entity';
import { CreateErrorLog } from '../entities/api/error-request.entity';

@UseGuards(ApiKeyGuard, AdminKeyGuard)
@Controller('logs')
export class LogsController {
    constructor(private logService: LogsService, private errorService: ErrorsService) { }
    @Post('create-log')
    createLog(@Body() payload: CreateLog) {
        return this.logService.create(payload)
    }

    @Post('create-error')
    createErrorLog(@Body() payload: CreateErrorLog) {
        return this.errorService.create(payload)
    }
}
