import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Messages } from 'src/common/messages';
import { EvaluationsSectorsQuestions } from '../../../evaluations/entities/database/questions/questions-sectors.entity';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';

@Injectable()
export class EvaluationsQuestionsSectorsService extends ServicesPropierties implements IServices<EvaluationsSectorsQuestions, undefined, undefined> {
    constructor(
        @InjectRepository(EvaluationsSectorsQuestions) private secQuesRepo: Repository<EvaluationsSectorsQuestions>
    ) {
        super('Evaluations sectors questions', [
            "hierarchy_departments",
            "questions",
            "sectors_evaluatioons"
        ])
    }

    findAll(): Promise<HttpResponse<EvaluationsSectorsQuestions[]>> {
        return new Promise<HttpResponse<EvaluationsSectorsQuestions[]>>(async (resolve, reject) => {
            try {
                const questionsSectors = await this.secQuesRepo.find({
                    relations: this.relationsTable
                })
                //Si no hay erorres devolvemos
                resolve({ body: questionsSectors, message: Messages.SHOW_DATA + this.relationsTable })
            } catch (error) {
                reject(error)
            }
        })
    }
}
