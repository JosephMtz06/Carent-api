import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { CreateClosureProject, UpdateClosureProject } from 'src/projects/entities/api/closure-request.entity';
import { ProjectsClosure } from 'src/projects/entities/database/additionals/project-closure.entity';
import { ProjectsService } from '../projects.service';
import HttpResponse from 'src/interfaces/http.interface';
import { Messages } from 'src/common/messages';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ClosureProjectsService extends ServicesPropierties implements IServices<ProjectsClosure, CreateClosureProject, UpdateClosureProject> {
    constructor(
        @InjectRepository(ProjectsClosure) private closureProRepo: Repository<ProjectsClosure>,
        private projectService: ProjectsService) {
        super('Closure projects', [
            'project'
        ])
    }

    findAll(): Promise<HttpResponse<ProjectsClosure[]>> {
        return new Promise<HttpResponse<ProjectsClosure[]>>(async (resolve, reject) => {
            try {
                const closureProjects = await this.closureProRepo.find({ relations: this.relationsTable })
                //Devolvemos
                resolve({ body: closureProjects, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<ProjectsClosure>> {
        return new Promise<HttpResponse<ProjectsClosure>>(async (resolve, reject) => {
            try {
                const closureProject = await this.closureProRepo.findOne({
                    where: { 'closure_id': columnId },
                    relations: this.relationsTable
                })
                if (!closureProject) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                //Devolvemos
                resolve({ body: closureProject, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: CreateClosureProject): Promise<HttpResponse<ProjectsClosure>> {
        return new Promise<HttpResponse<ProjectsClosure>>(async (resolve, reject) => {
            try {
                const createClosureProject = this.closureProRepo.create(payload)
                //Relaciones
                createClosureProject.project = (await this.projectService.findOne(payload.project_id)).body
                //Guardamos
                this.closureProRepo.save(createClosureProject)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    update(columnId: number, payload: UpdateClosureProject): Promise<HttpResponse<ProjectsClosure>> {
        return new Promise<HttpResponse<ProjectsClosure>>(async (resolve, reject) => {
            try {
                //Revisamos si existe
                const closureProject = (await this.findOne(columnId)).body
                //Si existe creamos el update y la relacion
                const updateClosureProject = this.closureProRepo.merge(closureProject, payload)
                updateClosureProject.project = (await this.projectService.findOne(payload.project_id)).body
                //Guardamos
                this.closureProRepo.save(updateClosureProject)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
