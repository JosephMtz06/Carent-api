import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { CreateAdditionalProjectValue, UpdateAdditionalProjectValue } from 'src/projects/entities/api/additional-request.entity';
import { ProjectsAdditionalValues } from 'src/projects/entities/database/additionals/adds-value.entity';
import { Repository } from 'typeorm';
import { ProjectsService } from '../projects.service';
import { StatusService } from 'src/config/services/status/status.service';
import dateDefault from 'src/common/dateDefault';

@Injectable()
export class AdditionalValueService extends ServicesPropierties implements IServices<ProjectsAdditionalValues, CreateAdditionalProjectValue, UpdateAdditionalProjectValue> {
    constructor(
        @InjectRepository(ProjectsAdditionalValues) private addValuesRepo: Repository<ProjectsAdditionalValues>,
        private projectService: ProjectsService,
        private statusService: StatusService) {
        super('Aditionals value project', [
            'project',
            'status'
        ])
    }

    findAll(): Promise<HttpResponse<ProjectsAdditionalValues[]>> {
        return new Promise<HttpResponse<ProjectsAdditionalValues[]>>(async (resolve, reject) => {
            try {
                const additionalsValues = await this.addValuesRepo.find({ relations: this.relationsTable })
                //Devolvemos
                resolve({ body: additionalsValues, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<ProjectsAdditionalValues>> {
        return new Promise<HttpResponse<ProjectsAdditionalValues>>(async (resolve, reject) => {
            try {
                const additionalValue = await this.addValuesRepo.findOne({
                    where: { 'pa_value_id': columnId },
                    relations: this.relationsTable
                })
                if (!additionalValue) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                //Devolvemos
                resolve({ body: additionalValue, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: CreateAdditionalProjectValue): Promise<HttpResponse<ProjectsAdditionalValues>> {
        return new Promise<HttpResponse<ProjectsAdditionalValues>>(async (resolve, reject) => {
            try {
                const createAdditionalValue = this.addValuesRepo.create(payload)
                //Relaciones
                createAdditionalValue.project = (await this.projectService.findOne(payload.project_id)).body
                createAdditionalValue.status = (await this.statusService.findOne(payload.status_id)).body
                //Fecha por defecto
                if (!payload.register_date) createAdditionalValue.register_date = dateDefault()
                //Guardamos
                this.addValuesRepo.save(createAdditionalValue)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    update(columnId: number, payload: UpdateAdditionalProjectValue): Promise<HttpResponse<ProjectsAdditionalValues>> {
        return new Promise<HttpResponse<ProjectsAdditionalValues>>(async (resolve, reject) => {
            try {
                //Revisamos si existe
                const additionalValue = (await this.findOne(columnId)).body
                //Si existe creamos el update y la relacion
                const updateAdditionalValue = this.addValuesRepo.merge(additionalValue, payload)
                updateAdditionalValue.project = (await this.projectService.findOne(payload.project_id)).body
                updateAdditionalValue.status = (await this.statusService.findOne(payload.status_id)).body
                //Guardamos
                this.addValuesRepo.save(updateAdditionalValue)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
