import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { ConfigService } from '../services/config.service';
import { CreateConfig, UpdateConfig } from '../entities/config.entity';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';

@UseGuards(ApiKeyGuard, AdminKeyGuard)
@Controller('config')
export class ConfigController {
    constructor(private readonly configService: ConfigService) { }

    @Get()
    getAll() {
        return this.configService.showAll()
    }

    @Post('create')
    create(@Body() payload: CreateConfig) {
        return this.configService.insertConfig(payload)
    }

    @Put('update/:id')
    update(@Param('id', ParseIntPipe) configId: number, @Body() payload: UpdateConfig) {
        return this.configService.updateConfig(configId, payload)
    }
}
