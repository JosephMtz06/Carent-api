import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { NivelsPositionService } from 'src/config/services/nivels-position/nivels-position.service';

@UseGuards(ApiKeyGuard, AdminKeyGuard)
@Controller('nivels-position')
export class NivelsPositionController {
    constructor(private readonly nivelPositionService: NivelsPositionService) { }

    @Get()
    showAll() {
        return this.nivelPositionService.findAll()
    }

    @Get(':id')
    showOne(@Param('id', ParseIntPipe) nivelPositionId: number) {
        return this.nivelPositionService.findOne(nivelPositionId)
    }
}
