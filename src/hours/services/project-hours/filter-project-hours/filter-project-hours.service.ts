import { Injectable } from '@nestjs/common';
import { ProjectHoursService } from '../project-hours.service';
import dateInterval from 'src/common/dateInterval';
import { Between } from 'typeorm';
import HttpResponse from 'src/interfaces/http.interface';
import { LoadProjectHours } from 'src/hours/entities/database/projects-hours/project-hours.entity';
import { Messages } from 'src/common/messages';
import { DateIntervalReq } from 'src/hours/entities/api/hours-request.entity';
import IHoursIntervalPropierties from 'src/interfaces/dateInterval.interface';

@Injectable()
export class FilterProjectHoursService extends ProjectHoursService implements IHoursIntervalPropierties<LoadProjectHours> {
    async findAllPerDate(payload: DateIntervalReq): Promise<HttpResponse<LoadProjectHours[]>> {
        try {
            const start = payload.start_date ?? dateInterval().start;
            const end = payload.end_date ?? dateInterval().end;
            //Una vez acomodamos las fechas hacemos el request
            const projectHours = await this.loadProRepo.find({
                relations: this.relationsTable,
                where: {
                    "register_date": Between(new Date(start), new Date(end)),
                }
            })
            //Si todo es correcto, devolvemos
            return { body: projectHours, message: Messages.SHOW_DATA + this.table }
        } catch (error) {
            throw error
        }
    }

    /**
     * Filtra las horas por usuario que registra
     * @param userId Id del usuario
     */
    async findAllPerUser(userId: number): Promise<HttpResponse<LoadProjectHours[]>> {
        try {
            const projectHours = await this.loadProRepo.find({
                relations: this.relationsTable,
                where: {
                    "register_date": Between(new Date(dateInterval().start), new Date(dateInterval().end)),
                    "users": { user_id: userId }
                }
            })
            //Si todo es correcto, devolvemos
            return { body: projectHours, message: Messages.SHOW_DATA + this.table }
        } catch (error) {
            throw error
        }
    }

    /**
     * Filtra las horas por manager asignado
     * @param managerId 
     */
    async findAllPerManager(managerId: number): Promise<HttpResponse<LoadProjectHours[]>> {
        try {
            const projectHours = await this.loadProRepo.find({
                relations: this.relationsTable,
                where: {
                    "register_date": Between(new Date(dateInterval().start), new Date(dateInterval().end)),
                    "user_assigned": {
                        department_assigned: {
                            user: {
                                user_id: managerId
                            }
                        }
                    }
                }
            })
            //Si todo es correcto, devolvemos
            return { body: projectHours, message: Messages.SHOW_DATA + this.table }
        } catch (error) {
            throw error
        }
    }

    /**
    * Filtra las horas por departamento
    * @param departId Id del departamento
    */
    async findAllPerDepart(departId: number): Promise<HttpResponse<LoadProjectHours[]>> {
        try {
            const adminHours = await this.loadProRepo.find({
                relations: this.relationsTable,
                where: {
                    "register_date": Between(new Date(dateInterval().start), new Date(dateInterval().end)),
                    "user_assigned": {
                        "department_assigned": {
                            "department": {
                                "department_id": departId
                            }
                        }
                    }
                }
            })
            //Si todo es correcto, devolvemos
            return { body: adminHours, message: Messages.SHOW_DATA + this.table }
        } catch (error) {
            throw error
        }
    }

    /**
     * Filtra por proyecto en un intervalo de fecha
     * @param projectId Id del proyecto
     * @param payload Intervalo de fechas
     * @returns 
     */
    async findAllPerProject(projectId: number, payload: DateIntervalReq): Promise<HttpResponse<LoadProjectHours[]>> {
        try {
            const start = payload.start_date ?? dateInterval().start;
            const end = payload.end_date ?? dateInterval().end;

            //Tras filtrar
            const projectHours = await this.loadProRepo.find({
                relations: this.relationsTable,
                where: {
                    "register_date": Between(new Date(start), new Date(end)),
                    "user_assigned": {
                        department_assigned: {
                            project: {
                                project_id: projectId
                            }
                        }
                    }
                }
            })

            //Si todo es correcto, devolvemos
            return { body: projectHours, message: Messages.SHOW_DATA + this.table }
        } catch (error) {
            throw error
        }
    }
}
