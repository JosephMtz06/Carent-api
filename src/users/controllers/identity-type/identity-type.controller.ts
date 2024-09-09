import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { IdentityTypeService } from 'src/users/services/identity-type/identity-type.service';

@UseGuards(ApiKeyGuard)
@Controller('identity-type')
export class IdentityTypeController {
    constructor(private identityTypeService: IdentityTypeService) { }

    //Obtener todos
    @Get()
    getAll() {
        return this.identityTypeService.findAll();
    }
}
