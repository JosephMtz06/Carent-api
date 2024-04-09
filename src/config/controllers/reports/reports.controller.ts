import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { ReportsService } from 'src/config/services/reports/reports.service';

@UseGuards(ApiKeyGuard, AdminKeyGuard)
@Controller('reports')
export class ReportsController {

    constructor(private reportService: ReportsService) { }

    @Get()
    showAll() {
        return this.reportService.findAll()
    }

    @Get(':id')
    showOne(@Param('id', ParseIntPipe) reportId: number) {
        return this.reportService.findOne(reportId)
    }
}
