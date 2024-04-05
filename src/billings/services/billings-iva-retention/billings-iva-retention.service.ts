import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BillingsRetentionIva } from 'src/billings/entities/database/taxes/iva-retention.entity';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';

@Injectable()
export class BillingsIvaRetentionService extends ServicesPropierties implements IServices<BillingsRetentionIva, undefined, undefined> {
    constructor(@InjectRepository(BillingsRetentionIva) private retentionIvaRepo: Repository<BillingsRetentionIva>) {
        super("Billing Retention Iva", ["status"])
    }

    findAll(): Promise<HttpResponse<BillingsRetentionIva[]>> {
        return new Promise<HttpResponse<BillingsRetentionIva[]>>(async (resolve, reject) => {
            try {
                const retentionsIvaInfo = await this.retentionIvaRepo.find({ relations: this.relationsTable })
                //Si no hay errores
                resolve({ body: retentionsIvaInfo, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<BillingsRetentionIva>> {
        return new Promise<HttpResponse<BillingsRetentionIva>>(async (resolve, reject) => {
            try {
                const retentionIvaInfo = await this.retentionIvaRepo.findOne({
                    where: { "retention_id": columnId },
                    relations: this.relationsTable
                })
                //Revisamos que exista
                if (!retentionIvaInfo) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: retentionIvaInfo, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
