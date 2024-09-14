import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { SectorsService } from 'src/clients/services/sectors/sectors.service';

@UseGuards(ApiKeyGuard)
@Controller('sectors')
export class SectorsController {
    constructor(private clientsServices: SectorsService) { }

    @Get()
    getAll() {
        return this.clientsServices.findAll()
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.clientsServices.findOne(columnId)
    }
}
