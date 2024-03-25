import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { CreateAdditionalProjectHours, CreateAdditionalProjectValue, UpdateAdditionalProjectHours, UpdateAdditionalProjectValue } from 'src/projects/entities/api/additional-request.entity';
import { AdditionalHoursService } from 'src/projects/services/additional-hours/additional-hours.service';
import { AdditionalValueService } from 'src/projects/services/additional-value/additional-value.service';

@UseGuards(ApiKeyGuard)
@Controller('projects-additional')
export class AdditionalController {
    constructor(private addProValueService: AdditionalValueService, private addProHourService: AdditionalHoursService) { }

    @Get('values')
    getAllAdditionalValues() {
        return this.addProValueService.findAll()
    };

    @Get('hours')
    getAllAdditionalHours() {
        return this.addProHourService.findAll()
    }

    @UseGuards(AdminKeyGuard)
    @Post('values/create')
    createAdditionalValue(@Body() payload: CreateAdditionalProjectValue) {
        return this.addProValueService.create(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Post('hours/create')
    createAdditionalHour(@Body() payload: CreateAdditionalProjectHours) {
        return this.addProHourService.create(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('values/update/:id')
    modifyAdditionalValues(@Param('id', ParseIntPipe) columnId: number, @Body() payload: UpdateAdditionalProjectValue) {
        return this.addProValueService.update(columnId, payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('hours/update/:id')
    modifyAdditionalHours(@Param('id', ParseIntPipe) columnId: number, @Body() payload: UpdateAdditionalProjectHours) {
        return this.addProHourService.update(columnId, payload)
    }

    @Get('values/:id')
    getOneAdditionalValue(@Param('id', ParseIntPipe) columnId: number) {
        return this.addProValueService.findOne(columnId)
    };

    @Get('hours/:id')
    getOneAdditionalHour(@Param('id', ParseIntPipe) columnId: number) {
        return this.addProHourService.findOne(columnId)
    };
}
