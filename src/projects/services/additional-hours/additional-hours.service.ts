import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import IServices from 'src/interfaces/services.interface';
import { CreateAdditionalProjectHours, UpdateAdditionalProjectHours } from 'src/projects/entities/api/additional-request.entity';
import { ProjectsAdditionalHours } from 'src/projects/entities/database/additionals/adds-hours.entity';
import { Repository } from 'typeorm';
import { ProjectsService } from '../projects.service';
import { StatusService } from 'src/config/services/status/status.service';
import HttpResponse from 'src/interfaces/http.interface';
import { Messages } from 'src/common/messages';
import { InjectRepository } from '@nestjs/typeorm';
import { DepartmentsAssignedService } from '../departments-assigned/departments-assigned.service';
import dateDefault from 'src/common/dateDefault';

@Injectable()
export class AdditionalHoursService implements IServices<ProjectsAdditionalHours, CreateAdditionalProjectHours, UpdateAdditionalProjectHours> {
    table: string = 'Aditional hours project';
    relationsTable: string[] = [
        'department_assigned',
        'department_assigned.department',
        'department_assigned.project',
        'status'
    ];

    constructor(
        @InjectRepository(ProjectsAdditionalHours) private addHoursRepo: Repository<ProjectsAdditionalHours>,
        private deparAssignedService: DepartmentsAssignedService,
        private statusService: StatusService) { }

    findAll(): Promise<HttpResponse<ProjectsAdditionalHours[]>> {
        return new Promise<HttpResponse<ProjectsAdditionalHours[]>>(async (resolve, reject) => {
            try {
                const additionalsHours = await this.addHoursRepo.find({ relations: this.relationsTable })
                //Devolvemos
                resolve({ body: additionalsHours, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<ProjectsAdditionalHours>> {
        return new Promise<HttpResponse<ProjectsAdditionalHours>>(async (resolve, reject) => {
            try {
                const additionalHour = await this.addHoursRepo.findOne({
                    where: { 'pa_hours_id': columnId },
                    relations: this.relationsTable
                })
                if (!additionalHour) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                //Devolvemos
                resolve({ body: additionalHour, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: CreateAdditionalProjectHours): Promise<HttpResponse<ProjectsAdditionalHours>> {
        return new Promise<HttpResponse<ProjectsAdditionalHours>>(async (resolve, reject) => {
            try {
                const createAdditionalHour = this.addHoursRepo.create(payload)
                //Relaciones
                createAdditionalHour.department_assigned = (await this.deparAssignedService.findOne(payload.department_assigned_id)).body
                createAdditionalHour.status = (await this.statusService.findOne(payload.status_id)).body
                //Fecha por defecto
                if (!payload.register_date) createAdditionalHour.register_date = dateDefault()
                //Guardamos
                this.addHoursRepo.save(createAdditionalHour)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    update(columnId: number, payload: UpdateAdditionalProjectHours): Promise<HttpResponse<ProjectsAdditionalHours>> {
        return new Promise<HttpResponse<ProjectsAdditionalHours>>(async (resolve, reject) => {
            try {
                //Revisamos si existe
                const additionalHour = (await this.findOne(columnId)).body
                //Si existe creamos el update y la relacion
                const updateAdditionalHour = this.addHoursRepo.merge(additionalHour, payload)
                updateAdditionalHour.department_assigned = (await this.deparAssignedService.findOne(payload.department_assigned_id)).body
                updateAdditionalHour.status = (await this.statusService.findOne(payload.status_id)).body
                //Guardamos
                this.addHoursRepo.save(updateAdditionalHour)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
