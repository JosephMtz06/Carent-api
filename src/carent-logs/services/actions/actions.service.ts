import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LogsActions } from 'src/carent-logs/entities/database/actions/actions.entity';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';

@Injectable()
export class ActionsService extends ServicesPropierties implements IServices<LogsActions, undefined, undefined> {
    constructor(@InjectRepository(LogsActions) private logActionTypeRepo: Repository<LogsActions>) {
        super('Log action type')
    }

    findAll(): Promise<HttpResponse<LogsActions[]>> {
        return new Promise<HttpResponse<LogsActions[]>>(async (resolve, reject) => {
            try {
                const logsActions = await this.logActionTypeRepo.find()
                //Devolvemos
                resolve({ body: logsActions, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<LogsActions>> {
        return new Promise<HttpResponse<LogsActions>>(async (resolve, reject) => {
            try {
                const logAction = await this.logActionTypeRepo.findOne({
                    where: { 'action_id': columnId }
                })
                //Devolvemos
                if (!logAction) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: logAction, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
