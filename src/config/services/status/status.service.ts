import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Messages } from 'src/common/messages';
import { ControlStatus } from 'src/config/entities/status.entity';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';

@Injectable()
export class StatusService extends ServicesPropierties implements IServices<ControlStatus, undefined, undefined> {
    constructor(@InjectRepository(ControlStatus) private statusRepo: Repository<ControlStatus>) {
        super('status')
    }

    findAll(): Promise<HttpResponse<ControlStatus[]>> {
        return new Promise<HttpResponse<ControlStatus[]>>(async (resolve, reject) => {
            try {
                const status = await this.statusRepo.find()
                resolve({ body: status, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<ControlStatus>> {
        return new Promise<HttpResponse<ControlStatus>>(async (resolve, reject) => {
            try {
                const status = await this.statusRepo.findOne({ where: { 'status_id': columnId } })
                if (!status) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: status, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
