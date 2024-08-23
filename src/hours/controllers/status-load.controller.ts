import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { StatusLoadService } from '../services/status-load.service';

@UseGuards(ApiKeyGuard)
@UseGuards(AdminKeyGuard)
@Controller('status-load')
export class StatusLoadController {
    constructor(private statusLoadService: StatusLoadService) { }

    @Get()
    getAll() {
        return this.statusLoadService.findAll()
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.statusLoadService.findOne(columnId)
    }
}
