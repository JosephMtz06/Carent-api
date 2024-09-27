import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { CreateEvaluationsPromotions, UpdateEvaluationsPromotions } from 'src/evaluations/entities/api/evaluations-promotions-request.entity';
import { EvaluationsPromotionsService } from 'src/evaluations/services/evaluations-promotions/evaluations-promotions.service';

@UseGuards(ApiKeyGuard)
@Controller('evaluations-promotions')
export class EvaluationsPromotionsController {
    constructor(private evalPromoServices: EvaluationsPromotionsService) { }

    @Get()
    getAll() {
        return this.evalPromoServices.findAll()
    }

    @UseGuards(AdminKeyGuard)
    @Post('create')
    generate(@Body() payload: CreateEvaluationsPromotions) {
        return this.evalPromoServices.create(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('update/:id')
    modify(@Param('id', ParseIntPipe) columnId: number, @Body() payload: UpdateEvaluationsPromotions) {
        return this.evalPromoServices.update(columnId, payload)
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.evalPromoServices.findOne(columnId)
    }
}
