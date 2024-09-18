import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { EvaluationsProjectsService } from 'src/evaluations/services/evaluations-projects/evaluations-projects.service';

@UseGuards(ApiKeyGuard)
@Controller('evaluations-projects')
export class EvaluationsProjectsController {
    constructor(private evalProjService: EvaluationsProjectsService) { }

    @Get()
    getAll() {
        return this.evalProjService.findAll()
    }
}
