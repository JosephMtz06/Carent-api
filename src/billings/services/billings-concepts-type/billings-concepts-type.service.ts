import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BillingsConceptsType } from 'src/billings/entities/database/concepts/concepts.entity';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';

@Injectable()
export class BillingsConceptsTypeService implements IServices<BillingsConceptsType, undefined, undefined> {
    table: string = 'Billing Concept Type';
    relationsTable: string[] = [];

    constructor(@InjectRepository(BillingsConceptsType) private billConceptTypeRepo: Repository<BillingsConceptsType>) { }

    findAll(): Promise<HttpResponse<BillingsConceptsType[]>> {
        return new Promise<HttpResponse<BillingsConceptsType[]>>(async (resolve, reject) => {
            try {
                const conceptsType = await this.billConceptTypeRepo.find()
                //Si no hay errores, devolvemos
                resolve({ body: conceptsType, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<BillingsConceptsType>> {
        return new Promise<HttpResponse<BillingsConceptsType>>(async (resolve, reject) => {
            try {
                const conceptType = await this.billConceptTypeRepo.findOne({ where: { "bill_concept_type_id": columnId } })
                //Revisamos que exista
                if (!conceptType) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: conceptType, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
