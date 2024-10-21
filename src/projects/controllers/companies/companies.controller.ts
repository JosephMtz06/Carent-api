import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { CompaniesService } from 'src/projects/services/companies/companies.service';

@UseGuards(ApiKeyGuard)
@Controller('companies')
export class CompaniesController {
    constructor(private companiesService: CompaniesService) { }

    @Get()
    getAll() {
        return this.companiesService.findAll()
    }
}
