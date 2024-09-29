import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateErrorLog } from 'src/carent-logs/entities/api/error-request.entity';
import { LogsErrors } from 'src/carent-logs/entities/database/errors/errors.entity';
import dateDefault from 'src/common/dateDefault';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';

@Injectable()
export class ErrorsService extends ServicesPropierties implements IServices<LogsErrors, CreateErrorLog, undefined> {
    constructor(@InjectRepository(LogsErrors) private logErrorRepo: Repository<LogsErrors>) {
        super('Log Errors')
    }

    create(payload: CreateErrorLog): Promise<HttpResponse<LogsErrors>> {
        return new Promise<HttpResponse<LogsErrors>>(async (resolve, reject) => {
            try {
                //Creamos la instancia para crear
                const createErrorLog = this.logErrorRepo.create(payload)
                //Fecha por defecto
                if (!payload.error_date) createErrorLog.error_date = dateDefault()
                this.logErrorRepo.save(createErrorLog)
                //Devolvemos
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
