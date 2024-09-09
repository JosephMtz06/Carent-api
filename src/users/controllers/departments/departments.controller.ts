import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { DepartmentsService } from 'src/users/services/departments/departments.service';

@UseGuards(ApiKeyGuard)
@Controller('departments')
export class DepartmentsController {
    constructor(private departmentsService: DepartmentsService) { }

    @Get()
    getAll() {
        return this.departmentsService.findAll()
    }
}
