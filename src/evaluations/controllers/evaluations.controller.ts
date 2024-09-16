import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { EvaluationsService } from '../services/evaluations.service';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { CreateEvaluations, UpdateEvaluations } from '../entities/api/evaluation-request.entity';

@UseGuards(ApiKeyGuard)
@Controller('evaluations')
export class EvaluationsController {
    constructor(private evaluationsServices: EvaluationsService) { }

    @Get()
    getAll() {
        return this.evaluationsServices.findAll()
    }

    @UseGuards(AdminKeyGuard)
    @Post('create')
    generate(@Body() payload: CreateEvaluations) {
        return this.evaluationsServices.create(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('update/:id')
    modify(@Param('id', ParseIntPipe) columnId: number, @Body() payload: UpdateEvaluations) {
        return this.evaluationsServices.update(columnId, payload)
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.evaluationsServices.findOne(columnId)
    }
}
