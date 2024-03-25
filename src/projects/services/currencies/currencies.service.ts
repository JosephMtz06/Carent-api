import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices from 'src/interfaces/services.interface';
import { ProjectsCurrencies } from 'src/projects/entities/database/info-projects/currencies.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CurrenciesService implements IServices<ProjectsCurrencies, undefined, undefined> {
    table: string = "Currencies";
    relationsTable: string[] = ['status'];

    constructor(
        @InjectRepository(ProjectsCurrencies) private currencyRepo: Repository<ProjectsCurrencies>) { }

    findAll(): Promise<HttpResponse<ProjectsCurrencies[]>> {
        return new Promise<HttpResponse<ProjectsCurrencies[]>>(async (resolve, reject) => {
            try {
                const currencies = await this.currencyRepo.find({ relations: this.relationsTable })
                //Si no hay ningun error devuelve las currencies
                resolve({ body: currencies, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<ProjectsCurrencies>> {
        return new Promise<HttpResponse<ProjectsCurrencies>>(async (resolve, reject) => {
            try {
                const currency = await this.currencyRepo.findOne({
                    where: { 'currency_id': columnId },
                    relations: this.relationsTable
                })
                if (!currency) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                //Devolvemos
                resolve({ body: currency, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
