import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EvaluationsProjects } from 'src/evaluations/entities/database/info/evaluations-projects.entity';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { ProjectsService } from 'src/projects/services/projects.service';
import { Repository } from 'typeorm';
import { EvaluationsService } from '../evaluations.service';
import { ICreateEvaluationsProjects } from 'src/interfaces/evaluations.interface';
import HttpResponse from 'src/interfaces/http.interface';
import { Messages } from 'src/common/messages';

@Injectable()
export class EvaluationsProjectsService extends ServicesPropierties implements IServices<EvaluationsProjects, ICreateEvaluationsProjects, undefined> {
    constructor(
        @InjectRepository(EvaluationsProjects) private evalProjRepo: Repository<EvaluationsProjects>,
        private projectService: ProjectsService,
        @Inject(forwardRef(() => EvaluationsService)) private evaluationsService: EvaluationsService
    ) {
        super("Evaluations Projects", [
            'evaluations',
            'projects',
            'projects.clients',
            'evaluations.user_evaluated',
            'evaluations.user_evaluated.hierarchy_positions',
            'evaluations.user_evaluated.hierarchy_departments',
            'evaluations.user_evaluated.hierarchy_positions.position_type',
            'evaluations.user_evaluator',
            'evaluations.details'
        ])
    }

    findAll(): Promise<HttpResponse<EvaluationsProjects[]>> {
        return new Promise<HttpResponse<EvaluationsProjects[]>>(async (resolve, reject) => {
            try {
                const evalProjects = await this.evalProjRepo.find({
                    relations: this.relationsTable
                })
                //Si no hay errores resolvemos
                resolve({ body: evalProjects, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: ICreateEvaluationsProjects): Promise<HttpResponse<EvaluationsProjects>> {
        return new Promise<HttpResponse<EvaluationsProjects>>(async (resolve, reject) => {
            try {
                const createEvalProject = this.evalProjRepo.create()
                //Acomodamos las relaciones
                createEvalProject.projects = (await this.projectService.findOne(payload.project_id)).body
                createEvalProject.evaluations = (await this.evaluationsService.findOne(payload.evaluation_id)).body
                //Guardamos
                this.evalProjRepo.save(createEvalProject)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

}
