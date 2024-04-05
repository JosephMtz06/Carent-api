import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ClientsCountries } from 'src/clients/entities/database/info-clients/countres.entity';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';

@Injectable()
export class CountriesService extends ServicesPropierties implements IServices<ClientsCountries, undefined, undefined> {
    constructor(@InjectRepository(ClientsCountries) private countriesRepo: Repository<ClientsCountries>) {
        super('Clients Countries')
    }

    findAll(): Promise<HttpResponse<ClientsCountries[]>> {
        return new Promise<HttpResponse<ClientsCountries[]>>(async (resolve, reject) => {
            try {
                const countries = await this.countriesRepo.find()
                resolve({ body: countries, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<ClientsCountries>> {
        return new Promise<HttpResponse<ClientsCountries>>(async (resolve, reject) => {
            try {
                const country = await this.countriesRepo.findOne({ where: { 'country_id': columnId } })
                if (!country) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                //Devolvemos
                resolve({ body: country, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
