import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import HttpResponse from 'src/interfaces/http.interface';
import { Messages } from 'src/common/messages';
import { ClientsSectors } from 'src/clients/entities/database/info-clients/sectors.entity';

@Injectable()
export class SectorsService extends ServicesPropierties implements IServices<ClientsSectors, undefined, undefined> {
    constructor(@InjectRepository(ClientsSectors) private clientSerRepo: Repository<ClientsSectors>) {
        super('Client Services', ['status'])
    }

    findAll(): Promise<HttpResponse<ClientsSectors[]>> {
        return new Promise<HttpResponse<ClientsSectors[]>>(async (resolve, reject) => {
            try {
                const clientServices = await this.clientSerRepo.find({
                    relations: this.relationsTable,
                    where: { "status": { "status_id": 1 } }
                })
                resolve({ body: clientServices, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<ClientsSectors>> {
        return new Promise<HttpResponse<ClientsSectors>>(async (resolve, reject) => {
            try {
                const clientService = await this.clientSerRepo.findOne({
                    where: { 'sector_id': columnId },
                    relations: this.relationsTable
                })
                if (!clientService) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: clientService, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
