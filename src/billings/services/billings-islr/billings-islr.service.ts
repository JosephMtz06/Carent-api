import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BillingsIslr } from 'src/billings/entities/database/taxes/islr.entity';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';

@Injectable()
export class BillingsIslrService extends ServicesPropierties implements IServices<BillingsIslr, undefined, undefined> {
    constructor(@InjectRepository(BillingsIslr) private billIslrRepo: Repository<BillingsIslr>) {
        super("Billings ISLR", ["status"])
    }

    findAll(): Promise<HttpResponse<BillingsIslr[]>> {
        return new Promise<HttpResponse<BillingsIslr[]>>(async (resolve, reject) => {
            try {
                const islrsInfo = await this.billIslrRepo.find({ relations: this.relationsTable })
                //Si no hay errores, devolvemos
                resolve({ body: islrsInfo, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<BillingsIslr>> {
        return new Promise<HttpResponse<BillingsIslr>>(async (resolve, reject) => {
            try {
                const islrInfo = await this.billIslrRepo.findOne({
                    where: { "islr_id": columnId },
                    relations: this.relationsTable
                })
                //Revisamos si existe
                if (!islrInfo) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: islrInfo, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
