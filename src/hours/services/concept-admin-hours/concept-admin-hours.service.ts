import { Injectable } from '@nestjs/common';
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
}
