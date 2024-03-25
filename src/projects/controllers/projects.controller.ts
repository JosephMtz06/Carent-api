import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { ProjectsService } from '../services/projects.service';
import { CreateProject, UpdateProject } from '../entities/api/projects-request.entity';

@UseGuards(ApiKeyGuard)
@Controller('projects')
export class ProjectsController {

    constructor(private projectService: ProjectsService) { }

    @Get()
    getAll() {
        return this.projectService.findAll()
    };

    @UseGuards(AdminKeyGuard)
    @Post('create')
    generate(@Body() payload: CreateProject) {
        return this.projectService.create(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('update/:id')
    modify(@Param('id', ParseIntPipe) columnId: number, @Body() payload: UpdateProject) {
        return this.projectService.update(columnId, payload)
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.projectService.findOne(columnId)
    };
}
