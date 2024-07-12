import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { PositionsService } from 'src/users/services/positions/positions.service';

@UseGuards(ApiKeyGuard)
@Controller('user-positions')
export class UserPositionsController {
    constructor(private positionsService: PositionsService) { }

    @Get()
    getAll() {
        return this.positionsService.findAll()
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) columnId: number) {
        return this.positionsService.findOne(columnId)
    }

}
