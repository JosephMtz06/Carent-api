import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Messages } from 'src/common/messages';
import { ControlReportsType } from 'src/config/entities/reports-type.entity';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';

@Injectable()
export class ReportsService extends ServicesPropierties implements IServices<ControlReportsType, undefined, undefined> {

    constructor(@InjectRepository(ControlReportsType) private reportsRepo: Repository<ControlReportsType>) {
        super('Reports Type', ["status"])
    }

    findAll(): Promise<HttpResponse<ControlReportsType[]>> {
        return new Promise<HttpResponse<ControlReportsType[]>>(async (resolve, reject) => {
            try {
                const reportsTypes = await this.reportsRepo.find({ relations: this.relationsTable })
                //Devolvemos
                resolve({ body: reportsTypes, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<ControlReportsType>> {
        return new Promise<HttpResponse<ControlReportsType>>(async (resolve, reject) => {
            try {
                const reportType = await this.reportsRepo.findOne({
                    where: { 'report_id': columnId },
                    relations: this.relationsTable
                })
                //Revisamos si existe
                if (!reportType) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: reportType, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
