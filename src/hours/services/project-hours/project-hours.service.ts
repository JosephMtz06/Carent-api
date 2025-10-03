import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateProjectHour, UpdateProjectHour } from 'src/hours/entities/api/project-hour-request.entity';
import { LoadProjectHours } from 'src/hours/entities/database/projects-hours/project-hours.entity';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { UsersAssignedService } from 'src/projects/services/users-assigned/users-assigned.service';
import { UsersService } from 'src/users/services/users.service';
import { Between, Repository } from 'typeorm';
import { StatusLoadService } from '../status-load.service';
import HttpResponse from 'src/interfaces/http.interface';
import { Messages } from 'src/common/messages';
import dateDefault from 'src/common/dateDefault';
import dateInterval from 'src/common/dateInterval';

@Injectable()
export class ProjectHoursService extends ServicesPropierties implements IServices<LoadProjectHours, CreateProjectHour, UpdateProjectHour> {
    constructor(
        @InjectRepository(LoadProjectHours) protected loadProRepo: Repository<LoadProjectHours>,
        protected userService: UsersService,
        protected userAssignedService: UsersAssignedService,
        protected statusLoadService: StatusLoadService
    ) {
        super("Project Hours", [
            "users",
            "user_assigned",
            "user_assigned.department_assigned",
            "user_assigned.department_assigned.department",
            "user_assigned.department_assigned.project",
            "user_assigned.department_assigned.project.status",
            "user_assigned.department_assigned.project.clients",
            "user_assigned.department_assigned.user",
            "status_load"
        ])
    }

    findAll(): Promise<HttpResponse<LoadProjectHours[]>> {
        return new Promise<HttpResponse<LoadProjectHours[]>>(async (resolve, reject) => {
            try {
                const projectHours = await this.loadProRepo.find({
                    relations: this.relationsTable,
                    where: { "register_date": Between(new Date(dateInterval().start), new Date(dateInterval().end)) }
                })
                resolve({ body: projectHours, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<LoadProjectHours>> {
        return new Promise<HttpResponse<LoadProjectHours>>(async (resolve, reject) => {
            try {
                const projectHour = await this.loadProRepo.findOne({
                    where: { "project_hour_id": columnId },
                    relations: this.relationsTable
                })
                if (!projectHour) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: projectHour, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: CreateProjectHour): Promise<HttpResponse<LoadProjectHours>> {
        return new Promise<HttpResponse<LoadProjectHours>>(async (resolve, reject) => {
            try {
                //Acomodamos el create y las relaciones
                const createProjectHour = this.loadProRepo.create({
                    ...payload,
                    "project_load_observation": payload.load_observation
                })
                createProjectHour.users = (await this.userService.findOne(payload.user_id)).body
                createProjectHour.user_assigned = (await this.userAssignedService.findOne(payload.user_assigned_id)).body
                createProjectHour.status_load = (await this.statusLoadService.findOne(payload.status_load_id)).body
                //Fecha por defecto
                if (!payload.register_date) createProjectHour.register_date = dateDefault()
                //Guardamos y devolvemos
                this.loadProRepo.save(createProjectHour)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    update(columnId: number, payload: UpdateProjectHour): Promise<HttpResponse<LoadProjectHours>> {
        return new Promise<HttpResponse<LoadProjectHours>>(async (resolve, reject) => {
            try {
                //Verificamos que exista
                const projectHour = (await this.findOne(columnId)).body
                //Si existe almacenamos el update y sus relaciones
                const updateProjectHour = this.loadProRepo.merge(projectHour, {
                    ...payload,
                    "project_load_observation": payload.load_observation
                })
                updateProjectHour.users = (await this.userService.findOne(payload.user_id)).body
                updateProjectHour.user_assigned = (await this.userAssignedService.findOne(payload.user_assigned_id)).body
                updateProjectHour.status_load = (await this.statusLoadService.findOne(payload.status_load_id)).body
                //Guardamos y devolvemos
                this.loadProRepo.save(updateProjectHour)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    /**
     * Metodo que elimina una hora de proyectos
     * @param columnId Almacena el ID de la hora de proyecto
     */
    delete(columnId: number): Promise<HttpResponse<LoadProjectHours>> {
        return new Promise<HttpResponse<LoadProjectHours>>(async (resolve, reject) => {
            try {
                const projectHour = (await this.findOne(columnId)).body
                //Si existe, eliminamos
                await this.loadProRepo.delete(projectHour.project_hour_id)
                resolve({ message: Messages.DELETE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
