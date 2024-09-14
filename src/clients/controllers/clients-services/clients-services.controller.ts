import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { ClientsServicesService } from 'src/clients/services/clients-services/clients-services.service';

@UseGuards(ApiKeyGuard)
@Controller('clients-services')
export class ClientsServicesController {
    constructor(private clientsServices: ClientsServicesService) { }

    @Get()
    getAll() {
        return this.clientsServices.findAll()
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.clientsServices.findOne(columnId)
    }
}
