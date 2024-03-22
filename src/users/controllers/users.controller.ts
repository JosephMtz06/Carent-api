import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { UsersService } from '../services/users.service';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { CreateUser, UpdateUser } from '../entities/api/users-request.entity';

@UseGuards(ApiKeyGuard)
@Controller('users')
export class UsersController {
    constructor(private userService: UsersService) { }

    @Get()
    getAll() {
        return this.userService.findAll()
    };

    @UseGuards(AdminKeyGuard)
    @Post('create')
    generate(@Body() payload: CreateUser) {
        return this.userService.create(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('update/:id')
    modify(@Param('id', ParseIntPipe) columnId: number, @Body() payload: UpdateUser) {
        return this.userService.update(columnId, payload)
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.userService.findOne(columnId)
    };

    @UseGuards(AdminKeyGuard)
    @Put('reset/pass')
    resetPass() {
        return this.userService.resetAllPassword();
    }
}
