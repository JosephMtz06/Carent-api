import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { CreateIntervalEvalProject, UpdateIntervalEvalProject } from 'src/projects/entities/api/interval-projEval-request.entity';
import { ProjectsIntervalEvaluations } from 'src/projects/entities/database/project-evaluation/project-evaluation.entity';
import { Repository } from 'typeorm';
import { ProjectsService } from '../projects.service';
import HttpResponse from 'src/interfaces/http.interface';
import { Messages } from 'src/common/messages';

@Injectable()
export class IntervalEvalService extends ServicesPropierties implements IServices<ProjectsIntervalEvaluations, CreateIntervalEvalProject, UpdateIntervalEvalProject> {
    constructor(
        @InjectRepository(ProjectsIntervalEvaluations) private intervalEvalRepo: Repository<ProjectsIntervalEvaluations>,
        private projectService: ProjectsService
    ) {
        super("Relation Eval Project", [
            'projects',
            'projects.clients',
            'projects.status'
        ])
    }

    findAll(): Promise<HttpResponse<ProjectsIntervalEvaluations[]>> {
        return new Promise<HttpResponse<ProjectsIntervalEvaluations[]>>(async (resolve, reject) => {
            try {
                const intervalEvals = await this.intervalEvalRepo.find({ relations: this.relationsTable })
                //Devolvemos
                resolve({ body: intervalEvals, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<ProjectsIntervalEvaluations>> {
        return new Promise<HttpResponse<ProjectsIntervalEvaluations>>(async (resolve, reject) => {
            try {
                const intervalEval = await this.intervalEvalRepo.findOne({
                    where: { 'project_inter_id': columnId },
                    relations: this.relationsTable
                })

                //Revisamos si existe
                if (!intervalEval) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: intervalEval, message: Messages.SHOW_DATA + this.table })

            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: CreateIntervalEvalProject): Promise<HttpResponse<ProjectsIntervalEvaluations>> {
        return new Promise<HttpResponse<ProjectsIntervalEvaluations>>(async (resolve, reject) => {
            try {
                const createIntervalEval = this.intervalEvalRepo.create(payload)
                //Acomodamos la relaciones
                createIntervalEval.projects = (await this.projectService.findOne(payload.project_id)).body
                //Guardamos
                this.intervalEvalRepo.save(createIntervalEval)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
