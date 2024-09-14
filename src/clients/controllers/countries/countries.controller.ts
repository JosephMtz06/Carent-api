import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { CountriesService } from 'src/clients/services/countries/countries.service';

@UseGuards(ApiKeyGuard)
@Controller('countries')
export class CountriesController {
    constructor(private clientsServices: CountriesService) { }

    @Get()
    getAll() {
        return this.clientsServices.findAll()
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.clientsServices.findOne(columnId)
    }
}
