import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { CreateProjectAssigned, CreateProjectDepartment, UpdateProjectAssigned, UpdateProjectDepartment } from 'src/projects/entities/api/assigned-request.entity';
import { DepartmentsAssignedService } from 'src/projects/services/departments-assigned/departments-assigned.service';
import { UsersAssignedService } from 'src/projects/services/users-assigned/users-assigned.service';

@UseGuards(ApiKeyGuard)
@Controller('projects-assigned')
export class ProjectsAssignedController {
    constructor(private proDepartAssignedService: DepartmentsAssignedService, private proUsersAssignedService: UsersAssignedService) { }

    @Get('department')
    getAllDepartmentAssigned() {
        return this.proDepartAssignedService.findAll()
    };

    @Get('users')
    getAllUsersAssigned() {
        return this.proUsersAssignedService.findAll()
    }

    @UseGuards(AdminKeyGuard)
    @Post('department/create')
    createDepartmentAssigned(@Body() payload: CreateProjectDepartment) {
        return this.proDepartAssignedService.create(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Post('users/create')
    createUsersAssigned(@Body() payload: CreateProjectAssigned) {
        return this.proUsersAssignedService.create(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('department/update/:id')
    modifyDepartmentAssigned(@Param('id', ParseIntPipe) columnId: number, @Body() payload: UpdateProjectDepartment) {
        return this.proDepartAssignedService.update(columnId, payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('users/update/:id')
    modifyUsersAssigned(@Param('id', ParseIntPipe) columnId: number, @Body() payload: UpdateProjectAssigned) {
        return this.proUsersAssignedService.update(columnId, payload)
    }

    @UseGuards(AdminKeyGuard)
    @Delete('department/delete/:id')
    clearDepartment(@Param('id', ParseIntPipe) columnId: number) {
        return this.proDepartAssignedService.delete(columnId)
    }

    @UseGuards(AdminKeyGuard)
    @Delete('users/delete/:id')
    clearUser(@Param('id', ParseIntPipe) columnId: number) {
        return this.proUsersAssignedService.delete(columnId)
    }

    @Get('department/:id')
    getOneDepartmentAssigned(@Param('id', ParseIntPipe) columnId: number) {
        return this.proDepartAssignedService.findOne(columnId)
    };

    @Get('department/manager/:id')
    getAllManagerAssigned(@Param('id', ParseIntPipe) columnId: number) {
        return this.proDepartAssignedService.findAllManager(columnId)
    };

    @Get('users/:id')
    getOneUserAssigned(@Param('id', ParseIntPipe) columnId: number) {
        return this.proUsersAssignedService.findOne(columnId)
    };

    @Get('users/user/:id')
    getAllUserAssigned(@Param('id', ParseIntPipe) columnId: number) {
        return this.proUsersAssignedService.findAllUser(columnId)
    }
}
