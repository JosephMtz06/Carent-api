import { Injectable } from '@nestjs/common';
import { AdminHoursService } from '../admin-hours.service';
import dateInterval from 'src/common/dateInterval';
import { Messages } from 'src/common/messages';
import { LoadProjectHours } from 'src/hours/entities/database/projects-hours/project-hours.entity';
import HttpResponse from 'src/interfaces/http.interface';
import { Between } from 'typeorm';
import { LoadAdminHours } from 'src/hours/entities/database/admin-hours/admin-hours.entity';

@Injectable()
export class FilterAdminHoursService extends AdminHoursService {
    /**
 * Filtra las horas por usuario que registra
 * @param userId Id del usuario
 */
    async findAllPerUser(userId: number): Promise<HttpResponse<LoadAdminHours[]>> {
        try {
            const adminHours = await this.loadAdminHourRepo.find({
                relations: this.relationsTable,
                where: {
                    "register_date": Between(new Date(dateInterval().start), new Date(dateInterval().end)),
                    "users": { user_id: userId }
                }
            })
            //Si todo es correcto, devolvemos
            return { body: adminHours, message: Messages.SHOW_DATA + this.table }
        } catch (error) {
            throw error
        }
    }
}
