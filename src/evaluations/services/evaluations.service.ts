import { forwardRef, HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Evaluations } from '../entities/database/evaluations.entity';
import { CreateEvaluations, CreateEvaluationsDetails, UpdateEvaluations } from '../entities/api/evaluation-request.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsersService } from '../../users/services/users.service';
import HttpResponse from 'src/interfaces/http.interface';
import { Messages } from 'src/common/messages';
import { EvaluationsDetailsUser } from '../entities/database/info/detail-user.entity';
import { Users } from '../../users/entities/database/users.entity';
import { EvaluationsProjectsService } from './evaluations-projects/evaluations-projects.service';
import dateDefault from 'src/common/dateDefault';

@Injectable()
export class EvaluationsService extends ServicesPropierties implements IServices<Evaluations, CreateEvaluations, UpdateEvaluations> {
    constructor(
        @InjectRepository(Evaluations) private evaluationsRepo: Repository<Evaluations>,
        @InjectRepository(EvaluationsDetailsUser) private detailsRepo: Repository<EvaluationsDetailsUser>,
        private userService: UsersService,
        @Inject(forwardRef(() => EvaluationsProjectsService)) private evalProjService: EvaluationsProjectsService
    ) {
        super("Evaluations", [
            'details',
            'user_evaluated',
            'user_evaluated.hierarchy_positions',
            'user_evaluated.hierarchy_departments',
            'user_evaluated.hierarchy_positions.position_type',
            'user_evaluator',
            'user_evaluator.hierarchy_positions'
        ])
    }

    findAll(): Promise<HttpResponse<Evaluations[]>> {
        return new Promise<HttpResponse<Evaluations[]>>(async (resolve, reject) => {
            try {
                const evaluations = await this.evaluationsRepo.find({
                    relations: this.relationsTable
                })
                //Si no hay errores resolvemos
                resolve({ body: evaluations, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<Evaluations>> {
        return new Promise<HttpResponse<Evaluations>>(async (resolve, reject) => {
            try {
                const evaluation = await this.evaluationsRepo.findOne({
                    where: { 'evaluation_id': columnId },
                    relations: this.relationsTable
                })
                //Revisamos si existe
                if (!evaluation) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST);
                resolve({ body: evaluation, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: CreateEvaluations): Promise<HttpResponse<Evaluations>> {
        return new Promise<HttpResponse<Evaluations>>(async (resolve, reject) => {
            try {
                const createEvaluation = this.evaluationsRepo.create(payload)
                //Acomodamos las relaciones
                createEvaluation.details = await this.detailsRepo.save(payload.details)
                createEvaluation.user_evaluated = await this.userRelations(payload.evaluated_id)
                //Fecha por defecto
                if (!payload.evaluation_au_date) createEvaluation.evaluation_au_date = dateDefault()
                //Guardamos
                const saveEval = await this.evaluationsRepo.save(createEvaluation)
                //Enviamos la relacion del projecto, si existe
                if (payload.project_id) await this.evalProjService.create({
                    project_id: payload.project_id,
                    evaluation_id: saveEval.evaluation_id
                })
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    update(columnId: number, payload: UpdateEvaluations): Promise<HttpResponse<Evaluations>> {
        return new Promise<HttpResponse<Evaluations>>(async (resolve, reject) => {
            try {
                //Revisamos si existe
                const evaluation = (await this.findOne(columnId)).body
                //Si existe acomodamos el update
                const updateEvaluation = this.evaluationsRepo.merge(evaluation, payload)
                //Acomodamos las relaciones
                if (payload.details) updateEvaluation.details = await this.detailsRepo.save({
                    ...evaluation.details,
                    ...payload.details
                });
                if (payload.evaluated_id) updateEvaluation.user_evaluated = await this.userRelations(payload.evaluated_id);
                if (payload.evaluator_id) updateEvaluation.user_evaluator = await this.userRelations(payload.evaluator_id);
                //Guardamos
                this.evaluationsRepo.save(updateEvaluation)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    private detailsRelations(detailsInfo: CreateEvaluationsDetails, detailId: number = null): EvaluationsDetailsUser {
        return {
            ...detailsInfo,
            evaluation_detail_id: detailId
        }
    }

    private async userRelations(userId: number): Promise<Users> {
        return (await this.userService.findOne(userId)).body
    }
}
