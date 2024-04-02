import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BillingsConcepts } from 'src/billings/entities/database/concepts/concepts.entity';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';

@Injectable()
export class BillingsConceptsService implements IServices<BillingsConcepts, undefined, undefined> {
    table: string = "Billing Concepts";
    relationsTable: string[] = [
        "bill_concept_type",
        "status"
    ];

    constructor(@InjectRepository(BillingsConcepts) private billConceptRepo: Repository<BillingsConcepts>) { }

    findAll(): Promise<HttpResponse<BillingsConcepts[]>> {
        return new Promise<HttpResponse<BillingsConcepts[]>>(async (resolve, reject) => {
            try {
                const concepts = await this.billConceptRepo.find({ relations: this.relationsTable })
                //Si no hay errores...
                resolve({ body: concepts, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<BillingsConcepts>> {
        return new Promise<HttpResponse<BillingsConcepts>>(async (resolve, reject) => {
            try {
                const concept = await this.billConceptRepo.findOne({
                    where: { "bill_concept_id": columnId },
                    relations: this.relationsTable
                })
                //Revisamos si existe
                if (!concept) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: concept, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
