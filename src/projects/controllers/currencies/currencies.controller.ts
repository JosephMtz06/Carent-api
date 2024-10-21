import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { CurrenciesService } from 'src/projects/services/currencies/currencies.service';

@UseGuards(ApiKeyGuard)
@Controller('currencies')
export class CurrenciesController {
    constructor(private currenciesService: CurrenciesService) { }

    @Get()
    getAll() {
        return this.currenciesService.findAll()
    }
}
