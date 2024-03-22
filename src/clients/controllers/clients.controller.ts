import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { ClientsService } from '../services/clients.service';
import { CreateClients, UpdateClients } from '../entities/api/client-request.entity';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';

@UseGuards(ApiKeyGuard)
@Controller('clients')
export class ClientsController {
    constructor(private clientService: ClientsService) { }

    @Get()
    getAll() {
        return this.clientService.findAll()
    };

    @UseGuards(AdminKeyGuard)
    @Post('create')
    generate(@Body() payload: CreateClients) {
        return this.clientService.create(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('update/:id')
    modify(@Param('id', ParseIntPipe) columnId: number, @Body() payload: UpdateClients) {
        return this.clientService.update(columnId, payload)
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.clientService.findOne(columnId)
    };
}
