import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AdminKeyGuard } from 'src/auth/guards/admin-key/admin-key.guard';
import { ApiKeyGuard } from 'src/auth/guards/api-key/api-key.guard';
import { EncryptService } from 'src/config/services/encrypt/encrypt.service';

@UseGuards(ApiKeyGuard, AdminKeyGuard)
@Controller('encrypt')
export class EncryptController {
    constructor(private readonly encryptService: EncryptService) { }

    @Get()
    showLast() {
        return this.encryptService.showLast()
    }

    @Post('/create')
    create() {
        return this.encryptService.insertEncryptInfo()
    }
}
