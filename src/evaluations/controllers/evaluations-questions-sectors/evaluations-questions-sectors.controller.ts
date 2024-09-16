import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { EvaluationsQuestionsSectorsService } from 'src/evaluations/services/evaluations-questions-sectors/evaluations-questions-sectors.service';

@UseGuards(ApiKeyGuard)
@Controller('evaluations-questions-sectors')
export class EvaluationsQuestionsSectorsController {
    constructor(private quesSecService: EvaluationsQuestionsSectorsService) { }

    @Get()
    getAll() {
        return this.quesSecService.findAll()
    }
}
