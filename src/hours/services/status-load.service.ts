import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { LoadStatus } from '../entities/database/status-load.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import HttpResponse from 'src/interfaces/http.interface';
import { Messages } from 'src/common/messages';

@Injectable()
export class StatusLoadService extends ServicesPropierties implements IServices<LoadStatus, undefined, undefined> {
    constructor(@InjectRepository(LoadStatus) private statuLoadRepo: Repository<LoadStatus>) {
        super("Load status")
    }

    findAll(): Promise<HttpResponse<LoadStatus[]>> {
        return new Promise<HttpResponse<LoadStatus[]>>(async (resolve, reject) => {
            try {
                const statusLoads = await this.statuLoadRepo.find()
                resolve({ body: statusLoads, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<LoadStatus>> {
        return new Promise<HttpResponse<LoadStatus>>(async (resolve, reject) => {
            try {
                const statusLoad = await this.statuLoadRepo.findOne({ where: { "status_load_id": columnId } })
                if (!statusLoad) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: statusLoad, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
