import { Injectable } from '@nestjs/common';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Logs } from '../entities/database/logs.entity';
import { CreateLog } from '../entities/api/logs-request.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActionsService } from './actions/actions.service';
import { UsersService } from 'src/users/services/users.service';
import HttpResponse from 'src/interfaces/http.interface';
import { Messages } from 'src/common/messages';
import dateDefault from 'src/common/dateDefault';

@Injectable()
export class LogsService extends ServicesPropierties implements IServices<Logs, CreateLog, undefined> {
    constructor(
        @InjectRepository(Logs) private logRepo: Repository<Logs>,
        private logActionService: ActionsService,
        private userService: UsersService
    ) {
        super('Logs', [
            "log_action",
            "users"
        ])
    }

    create(payload: CreateLog): Promise<HttpResponse<Logs>> {
        return new Promise<HttpResponse<Logs>>(async (resolve, reject) => {
            try {
                const createLog = this.logRepo.create(payload)
                //Acomodamos las relaciones
                createLog.log_action = (await this.logActionService.findOne(payload.action_id)).body
                createLog.users = (await this.userService.findOne(payload.user_id)).body
                //Fecha por defecto
                if (!payload.register_date) createLog.register_date = dateDefault()
                //Devolvemos
                this.logRepo.save(createLog)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
