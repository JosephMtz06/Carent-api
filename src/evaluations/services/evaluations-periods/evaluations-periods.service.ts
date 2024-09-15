import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Messages } from 'src/common/messages';
import { StatusService } from 'src/config/services/status/status.service';
import { CreateEvaluationsPeriods, UpdateEvaluationsPeriods } from 'src/evaluations/entities/api/evaluation-periods-request.entity';
import { EvaluationsPeriods } from 'src/evaluations/entities/database/info/evaluations-periods.entity';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';

@Injectable()
export class EvaluationsPeriodsService extends ServicesPropierties implements IServices<EvaluationsPeriods, CreateEvaluationsPeriods, UpdateEvaluationsPeriods> {
    constructor(
        @InjectRepository(EvaluationsPeriods) private periodsRepo: Repository<EvaluationsPeriods>,
        private statusService: StatusService
    ) {
        super("Evaluations Periods", [
            'status'
        ])
    }

    findAll(): Promise<HttpResponse<EvaluationsPeriods[]>> {
        return new Promise<HttpResponse<EvaluationsPeriods[]>>(async (resolve, reject) => {
            try {
                const periods = await this.periodsRepo.find({
                    relations: this.relationsTable
                })
                //Si no hay erorres devolvemos
                resolve({ body: periods, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<EvaluationsPeriods>> {
        return new Promise<HttpResponse<EvaluationsPeriods>>(async (resolve, reject) => {
            try {
                const period = await this.periodsRepo.findOne({
                    where: { 'evaluation_period_id': columnId },
                    relations: this.relationsTable
                })
                //Revisamos si existe
                if (!period) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST);
                resolve({ body: period, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: CreateEvaluationsPeriods): Promise<HttpResponse<EvaluationsPeriods>> {
        return new Promise<HttpResponse<EvaluationsPeriods>>(async (resolve, reject) => {
            try {
                const createPeriods = this.periodsRepo.create(payload)
                //Acomodamos las relaciones
                createPeriods.status = (await this.statusService.findOne(payload.status_id)).body
                //Guardamos
                this.periodsRepo.save(createPeriods)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                error(error)
            }
        })
    }

    update(columnId: number, payload: UpdateEvaluationsPeriods): Promise<HttpResponse<EvaluationsPeriods>> {
        return new Promise<HttpResponse<EvaluationsPeriods>>(async (resolve, reject) => {
            try {
                //Revisamos si existe
                const period = (await this.findOne(columnId)).body
                //Si existe acomodamos el update
                const updatePeriod = this.periodsRepo.merge(period, payload)
                //Acomodamos las relaciones
                updatePeriod.status = (await this.statusService.findOne(payload.status_id)).body
                //Guardamos
                this.periodsRepo.save(updatePeriod)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
