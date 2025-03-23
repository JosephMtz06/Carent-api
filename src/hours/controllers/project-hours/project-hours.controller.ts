import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { DateIntervalReq } from 'src/hours/entities/api/hours-request.entity';
import { CreateProjectHour, UpdateProjectHour } from 'src/hours/entities/api/project-hour-request.entity';
import { FilterProjectHoursService } from 'src/hours/services/project-hours/filter-project-hours/filter-project-hours.service';
import { ProjectHoursService } from 'src/hours/services/project-hours/project-hours.service';

@UseGuards(ApiKeyGuard)
@Controller('project-hours')
export class ProjectHoursController {
    constructor(
        private proHourService: FilterProjectHoursService) { }

    @Get()
    getAll() {
        return this.proHourService.findAll()
    };

    @Get('/perUser/:id')
    getAllPerUser(@Param('id', ParseIntPipe) columnId: number) {
        return this.proHourService.findAllPerUser(columnId)
    }

    @Get('/perManager/:id')
    getAllPerManager(@Param('id', ParseIntPipe) columnId: number) {
        return this.proHourService.findAllPerManager(columnId)
    }

    @Get('/perDepart/:id')
    getAllPerDepart(@Param('id', ParseIntPipe) columnId: number) {
        return this.proHourService.findAllPerDepart(columnId)
    }


    @Post('/dateInterval')
    getAllPerDate(@Body() payload: DateIntervalReq) {
        return this.proHourService.findAllPerDate(payload)
    }

    @Post('/perProject/:id')
    getAllPerProject(@Param('id', ParseIntPipe) columnId: number, @Body() payload: DateIntervalReq) {
        return this.proHourService.findAllPerProject(columnId, payload)
    }

    @UseGuards(AdminKeyGuard)
    @Post('create')
    generate(@Body() payload: CreateProjectHour) {
        return this.proHourService.create(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('update/:id')
    modify(@Param('id', ParseIntPipe) columnId: number, @Body() payload: UpdateProjectHour) {
        return this.proHourService.update(columnId, payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('delete/:id')
    clear(@Param('id', ParseIntPipe) columnId: number) {
        return this.proHourService.delete(columnId)
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.proHourService.findOne(columnId)
    };
}
