import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { StatusService } from 'src/config/services/status/status.service';

@UseGuards(ApiKeyGuard)
@UseGuards(AdminKeyGuard)
@Controller('status')
export class StatusController {
    constructor(private statusService: StatusService) { }

    @Get()
    getAll() {
        return this.statusService.findAll()
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.statusService.findOne(columnId)
    }
}
