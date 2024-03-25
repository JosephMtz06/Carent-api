import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { CreateClosureProject, UpdateClosureProject } from 'src/projects/entities/api/closure-request.entity';
import { ClosureProjectsService } from 'src/projects/services/closure-projects/closure-projects.service';

@UseGuards(ApiKeyGuard)
@Controller('projects-closure')
export class ClosureController {
    constructor(private closureService: ClosureProjectsService) { }

    @Get()
    getAll() {
        return this.closureService.findAll()
    };

    @UseGuards(AdminKeyGuard)
    @Post('create')
    generate(@Body() payload: CreateClosureProject) {
        return this.closureService.create(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('update/:id')
    modify(@Param('id', ParseIntPipe) columnId: number, @Body() payload: UpdateClosureProject) {
        return this.closureService.update(columnId, payload)
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.closureService.findOne(columnId)
    };
}
