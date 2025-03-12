import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { CreateIntervalEvalProject } from 'src/projects/entities/api/interval-projEval-request.entity';
import { IntervalEvalService } from 'src/projects/services/interval-eval/interval-eval.service';

@UseGuards(ApiKeyGuard)
@Controller('interval-eval')
export class IntervalEvalController {
    constructor(private intervalEvalService: IntervalEvalService) { }

    @Get()
    getAll() {
        return this.intervalEvalService.findAll()
    };

    @UseGuards(AdminKeyGuard)
    @Post('create')
    generate(@Body() payload: CreateIntervalEvalProject) {
        return this.intervalEvalService.create(payload)
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.intervalEvalService.findOne(columnId)
    };
}
