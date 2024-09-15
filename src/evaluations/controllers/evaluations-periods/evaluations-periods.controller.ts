import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { CreateEvaluationsPeriods, UpdateEvaluationsPeriods } from 'src/evaluations/entities/api/evaluation-periods-request.entity';
import { EvaluationsPeriodsService } from 'src/evaluations/services/evaluations-periods/evaluations-periods.service';

@UseGuards(ApiKeyGuard)
@Controller('evaluations-periods')
export class EvaluationsPeriodsController {
    constructor(private periodsService: EvaluationsPeriodsService) { }

    @Get()
    getAll() {
        return this.periodsService.findAll()
    }

    @UseGuards(AdminKeyGuard)
    @Post('create')
    generate(@Body() payload: CreateEvaluationsPeriods) {
        return this.periodsService.create(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('update/:id')
    modify(@Param('id', ParseIntPipe) columnId: number, @Body() payload: UpdateEvaluationsPeriods) {
        return this.periodsService.update(columnId, payload)
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.periodsService.findOne(columnId)
    }
}
