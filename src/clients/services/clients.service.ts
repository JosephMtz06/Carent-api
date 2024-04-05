import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Clients } from '../entities/database/clients.entity';
import { CreateClients, UpdateClients } from '../entities/api/client-request.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import HttpResponse from 'src/interfaces/http.interface';
import { Messages } from 'src/common/messages';
import { UsersService } from 'src/users/services/users.service';
import { SectorsService } from './sectors/sectors.service';
import { ClientsServicesService } from './clients-services/clients-services.service';
import { StatusService } from 'src/config/services/status/status.service';
import { CountriesService } from './countries/countries.service';

@Injectable()
export class ClientsService extends ServicesPropierties implements IServices<Clients, CreateClients, UpdateClients> {
    constructor(
        @InjectRepository(Clients) private clientRepo: Repository<Clients>,
        private usersServices: UsersService,
        private sectorServices: SectorsService,
        private clientServiceServices: ClientsServicesService,
        private countriesService: CountriesService,
        private statusService: StatusService
    ) {
        super("clients", [
            'users',
            'countries',
            'sectors',
            'services',
            'status'
        ])
    }

    findAll(): Promise<HttpResponse<Clients[]>> {
        return new Promise<HttpResponse<Clients[]>>(async (resolve, reject) => {
            try {
                const clients = await this.clientRepo.find({
                    relations: this.relationsTable
                })
                //Devolvemos clientes
                resolve({ body: clients, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<Clients>> {
        return new Promise<HttpResponse<Clients>>(async (resolve, reject) => {
            try {
                const client = await this.clientRepo.findOne({
                    where: { 'client_id': columnId },
                    relations: this.relationsTable
                })
                if (!client) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                //Devolvemos
                resolve({ body: client, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findPerCode(columnCode: string): Promise<HttpResponse<Clients>> {
        return new Promise<HttpResponse<Clients>>(async (resolve, reject) => {
            try {
                const client = await this.clientRepo.findOne({
                    where: { 'client_code': columnCode },
                    relations: this.relationsTable
                })
                //Nos aseguramos que no se repita
                if (!client) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: client, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: CreateClients): Promise<HttpResponse<Clients>> {
        return new Promise<HttpResponse<Clients>>(async (resolve, reject) => {
            try {
                const client = await this.clientRepo.findOne({ where: { 'client_code': payload.client_code } })
                if (client) throw new HttpException(Messages.DUPLICATED_ROW, HttpStatus.BAD_REQUEST)
                const createClients = this.clientRepo.create(payload)
                //Acomodamos las relaciones
                createClients.users = (await this.usersServices.findOne(payload.partner_id)).body
                createClients.countries = (await this.countriesService.findOne(payload.country_id)).body
                createClients.sectors = (await this.sectorServices.findOne(payload.sector_id)).body
                createClients.services = (await this.clientServiceServices.findOne(payload.service_id)).body
                createClients.status = (await this.statusService.findOne(payload.status_id)).body
                //Guardamos
                this.clientRepo.save(createClients)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    update(columnId: number, payload: UpdateClients): Promise<HttpResponse<Clients>> {
        return new Promise<HttpResponse<Clients>>(async (resolve, reject) => {
            try {
                const client = (await this.findOne(columnId)).body
                //Si existe el cliente actualizamos
                const updateClient = this.clientRepo.merge(client, payload)
                //Relaciones
                updateClient.users = (await this.usersServices.findOne(payload.partner_id)).body
                updateClient.countries = (await this.countriesService.findOne(payload.country_id)).body
                updateClient.sectors = (await this.sectorServices.findOne(payload.sector_id)).body
                updateClient.services = (await this.clientServiceServices.findOne(payload.service_id)).body
                updateClient.status = (await this.statusService.findOne(payload.status_id)).body
                //Guardamos
                this.clientRepo.save(updateClient)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
