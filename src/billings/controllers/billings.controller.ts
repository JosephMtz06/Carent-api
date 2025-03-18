import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { BillingsService } from '../services/billings.service';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { CreateBillings, UpdateBillings } from '../entities/api/billings-request.entity';

@UseGuards(ApiKeyGuard)
@Controller('billings')
export class BillingsController {
    constructor(private billingService: BillingsService) { }

    @Get()
    getAll() {
        return this.billingService.findAll()
    };

    @UseGuards(AdminKeyGuard)
    @Post('create')
    generate(@Body() payload: CreateBillings) {
        return this.billingService.create(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('update/:id')
    modify(@Param('id', ParseIntPipe) columnId: number, @Body() payload: UpdateBillings) {
        return this.billingService.update(columnId, payload)
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.billingService.findOne(columnId)
    };

    @Get('/project/:id')
    getPerProject(@Param('id', ParseIntPipe) columnId: number) {
        return this.billingService.findPerProject(columnId)
    }
}
