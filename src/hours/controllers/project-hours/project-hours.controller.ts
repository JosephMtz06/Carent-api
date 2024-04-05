import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { CreateProjectHour, UpdateProjectHour } from 'src/hours/entities/api/project-hour-request.entity';
import { ProjectHoursService } from 'src/hours/services/project-hours/project-hours.service';

@UseGuards(ApiKeyGuard)
@Controller('project-hours')
export class ProjectHoursController {
    constructor(private proHourService: ProjectHoursService) { }

    @Get()
    getAll() {
        return this.proHourService.findAll()
    };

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
