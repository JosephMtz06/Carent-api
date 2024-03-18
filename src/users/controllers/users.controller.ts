import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { UsersService } from '../services/users.service';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { CreateUser, UpdateUser } from '../entities/api/users-request.entity';

@UseGuards(ApiKeyGuard)
@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get()
    getAll() {
        return this.usersService.findAll()
    }

    @Get(':id')
    showOne(@Param('id', ParseIntPipe) userId: number) {
        return this.usersService.findOne(userId)
    }

    @UseGuards(AdminKeyGuard)
    @Post('create')
    generate(@Body() payload: CreateUser) {
        return this.usersService.create(payload)
    }

    @UseGuards(AdminKeyGuard)
    @Put('update/pasrests')
    resetPass() {
        return this.usersService.resetAllPassword();
    }

    @UseGuards(AdminKeyGuard)
    @Put('update/:id')
    modify(@Param('id', ParseIntPipe) userId: number, @Body() payload: UpdateUser) {
        return this.usersService.update(userId, payload)
    }
}
