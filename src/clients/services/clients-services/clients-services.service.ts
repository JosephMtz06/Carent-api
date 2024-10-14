import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ClientsServices } from 'src/clients/entities/database/info-clients/services.entity';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';

@Injectable()
export class ClientsServicesService extends ServicesPropierties implements IServices<ClientsServices, undefined, undefined> {
    constructor(@InjectRepository(ClientsServices) private clientSerRepo: Repository<ClientsServices>) {
        super('Client Services', ['status'])
    }

    findAll(): Promise<HttpResponse<ClientsServices[]>> {
        return new Promise<HttpResponse<ClientsServices[]>>(async (resolve, reject) => {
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

    findOne(columnId: number): Promise<HttpResponse<ClientsServices>> {
        return new Promise<HttpResponse<ClientsServices>>(async (resolve, reject) => {
            try {
                const clientService = await this.clientSerRepo.findOne({
                    where: { 'service_id': columnId },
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
