import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { CreateAdminHour, UpdateAdminHour } from 'src/hours/entities/api/admin-hour-request.entity';
import { DateIntervalReq } from 'src/hours/entities/api/hours-request.entity';
import { AdminHoursService } from 'src/hours/services/admin-hours/admin-hours.service';
import { FilterAdminHoursService } from 'src/hours/services/admin-hours/filter-admin-hours/filter-admin-hours.service';

@UseGuards(ApiKeyGuard)
@Controller('admin-hours')
export class AdminHoursController {
    constructor(private admHourService: FilterAdminHoursService) { }

    @Get()
    getAll() {
        return this.admHourService.findAll()
    };

    @Get('perUser/:id')
    getAllPerUser(@Param('id', ParseIntPipe) columnId: number) {
        return this.admHourService.findAllPerUser(columnId)
    }

    @Get('perDepart/:id')
    getAllPerDepart(@Param('id', ParseIntPipe) columnId: number) {
        return this.admHourService.findAllPerDepart(columnId)
    }

    @Post('/dateInterval')
    getAllPerDate(@Body() payload: DateIntervalReq) {
        return this.admHourService.findAllPerDate(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Post('create')
    generate(@Body() payload: CreateAdminHour) {
        return this.admHourService.create(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('update/:id')
    modify(@Param('id', ParseIntPipe) columnId: number, @Body() payload: UpdateAdminHour) {
        return this.admHourService.update(columnId, payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('delete/:id')
    clear(@Param('id', ParseIntPipe) columnId: number) {
        return this.admHourService.delete(columnId)
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.admHourService.findOne(columnId)
    };
}
