import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Messages } from 'src/common/messages';
import { LoadAdminConcept } from 'src/hours/entities/database/admin-hours/concepts-admin.entity';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';

@Injectable()
export class ConceptAdminHoursService extends ServicesPropierties implements IServices<LoadAdminConcept, undefined, undefined> {

    constructor(@InjectRepository(LoadAdminConcept) private loadConceptAdminRepo: Repository<LoadAdminConcept>) {
        super(
            "Concept admin hours",
            ["status"]
        )
    }

    findAll(): Promise<HttpResponse<LoadAdminConcept[]>> {
        return new Promise<HttpResponse<LoadAdminConcept[]>>(async (resolve, reject) => {
            try {
                const conceptsAdminHours = await this.loadConceptAdminRepo.find({ relations: this.relationsTable })
                resolve({ body: conceptsAdminHours, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<LoadAdminConcept>> {
        return new Promise<HttpResponse<LoadAdminConcept>>(async (resolve, reject) => {
            try {
                const conceptAdminHour = await this.loadConceptAdminRepo.findOne({
                    where: { "admin_hour_concept_id": columnId },
                    relations: this.relationsTable
                })
                if (!conceptAdminHour) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: conceptAdminHour, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
