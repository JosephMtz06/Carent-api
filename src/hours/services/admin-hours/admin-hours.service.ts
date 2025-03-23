import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateAdminHour, UpdateAdminHour } from 'src/hours/entities/api/admin-hour-request.entity';
import { LoadAdminHours } from 'src/hours/entities/database/admin-hours/admin-hours.entity';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { UsersService } from 'src/users/services/users.service';
import { Between, Repository } from 'typeorm';
import { ConceptAdminHoursService } from '../concept-admin-hours/concept-admin-hours.service';
import { StatusLoadService } from '../status-load.service';
import HttpResponse from 'src/interfaces/http.interface';
import { Messages } from 'src/common/messages';
import dateDefault from 'src/common/dateDefault';
import dateInterval from 'src/common/dateInterval';

@Injectable()
export class AdminHoursService extends ServicesPropierties implements IServices<LoadAdminHours, CreateAdminHour, UpdateAdminHour> {
    constructor(
        @InjectRepository(LoadAdminHours) protected loadAdminHourRepo: Repository<LoadAdminHours>,
        protected userService: UsersService,
        protected adminConceptService: ConceptAdminHoursService,
        protected statusLoadService: StatusLoadService
    ) {
        super('Load Admin Hours', [
            "users",
            "users.hierarchy_departments",
            "admin_concept",
            "approved_by",
            "status_load"
        ])
    }

    findAll(): Promise<HttpResponse<LoadAdminHours[]>> {
        return new Promise<HttpResponse<LoadAdminHours[]>>(async (resolve, reject) => {
            try {
                const adminHours = await this.loadAdminHourRepo.find({
                    relations: this.relationsTable,
                    where: { "register_date": Between(new Date(dateInterval().start), new Date(dateInterval().end)) }
                })
                //Si no hay errores devolvemos
                resolve({ body: adminHours, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<LoadAdminHours>> {
        return new Promise<HttpResponse<LoadAdminHours>>(async (resolve, reject) => {
            try {
                const adminHour = await this.loadAdminHourRepo.findOne({
                    where: { "admin_hour_id": columnId },
                    relations: this.relationsTable
                })
                if (!adminHour) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: adminHour, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: CreateAdminHour): Promise<HttpResponse<LoadAdminHours>> {
        return new Promise<HttpResponse<LoadAdminHours>>(async (resolve, reject) => {
            try {
                //Preparamos el create
                const createAdminHour = this.loadAdminHourRepo.create({
                    ...payload,
                    "admin_load_observation": payload.load_observation
                })
                //Revisamos las relaciones
                createAdminHour.approved_by = (await this.userService.findOne(payload.approved_user_id)).body
                createAdminHour.users = ((await this.userService.findOne(payload.user_id)).body)
                createAdminHour.admin_concept = (await this.adminConceptService.findOne(payload.admin_hour_concept_id)).body
                createAdminHour.status_load = (await this.statusLoadService.findOne(payload.status_load_id)).body
                //Fecha por defecto
                if (!payload.register_date) createAdminHour.register_date = dateDefault()
                //Guardamos y enviamos mensaje
                this.loadAdminHourRepo.save(createAdminHour)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    update(columnId: number, payload: UpdateAdminHour): Promise<HttpResponse<LoadAdminHours>> {
        return new Promise<HttpResponse<LoadAdminHours>>(async (resolve, reject) => {
            try {
                //Revisamos si ya existe la columna
                const adminHour = (await this.findOne(columnId)).body
                //Si existe, preparamos el update y las relaciones
                const updateAdminHour = this.loadAdminHourRepo.merge(adminHour, {
                    ...payload,
                    "admin_load_observation": payload.load_observation
                })
                updateAdminHour.approved_by = (await this.userService.findOne(payload.approved_user_id)).body
                updateAdminHour.users = ((await this.userService.findOne(payload.user_id)).body)
                updateAdminHour.admin_concept = (await this.adminConceptService.findOne(payload.admin_hour_concept_id)).body
                updateAdminHour.status_load = (await this.statusLoadService.findOne(payload.status_load_id)).body
                //Guardamos e informamos
                this.loadAdminHourRepo.save(updateAdminHour)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    /**
     * Metodo que elimina una hora, tras proporcionar su ID
     * @param columnId ID de la hora administrativa cargada
     */
    delete(columnId: number): Promise<HttpResponse<LoadAdminHours>> {
        return new Promise<HttpResponse<LoadAdminHours>>(async (resolve, reject) => {
            try {
                const adminHour = (await this.findOne(columnId)).body
                //Si la encuentra, borramos
                await this.loadAdminHourRepo.delete(adminHour.admin_hour_id)
                resolve({ message: Messages.DELETE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
