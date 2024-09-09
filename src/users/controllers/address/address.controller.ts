import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { AddressService } from 'src/users/services/address/address.service';

@UseGuards(ApiKeyGuard)
@Controller('address')
export class AddressController {
    constructor(private addressService: AddressService) { }

    @Get()
    getAll() {
        return this.addressService.findAll()
    }
}
