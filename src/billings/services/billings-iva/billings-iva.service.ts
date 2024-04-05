import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BillingsIva } from 'src/billings/entities/database/taxes/iva.entity';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';

@Injectable()
export class BillingsIvaService extends ServicesPropierties implements IServices<BillingsIva, undefined, undefined> {
    constructor(@InjectRepository(BillingsIva) private billIvaRepo: Repository<BillingsIva>) {
        super("Billings Iva", ["status"])
    }

    findAll(): Promise<HttpResponse<BillingsIva[]>> {
        return new Promise<HttpResponse<BillingsIva[]>>(async (resolve, reject) => {
            try {
                const ivasInfo = await this.billIvaRepo.find({ relations: this.relationsTable })
                //Si no hay error, devolvemos
                resolve({ body: ivasInfo, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<BillingsIva>> {
        return new Promise<HttpResponse<BillingsIva>>(async (resolve, reject) => {
            try {
                const ivaInfo = await this.billIvaRepo.findOne({
                    where: { "iva_id": columnId },
                    relations: this.relationsTable
                })
                //Revisamos si existe
                if (!ivaInfo) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: ivaInfo, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
