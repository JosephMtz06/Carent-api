import { Injectable } from '@nestjs/common';
import { ProjectHoursService } from '../project-hours.service';
import dateInterval from 'src/common/dateInterval';
import { Between } from 'typeorm';
import HttpResponse from 'src/interfaces/http.interface';
import { LoadProjectHours } from 'src/hours/entities/database/projects-hours/project-hours.entity';
import { Messages } from 'src/common/messages';

@Injectable()
export class FilterProjectHoursService extends ProjectHoursService {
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
}
