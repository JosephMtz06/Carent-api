import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateEvaluationsPromotions, UpdateEvaluationsPromotions } from 'src/evaluations/entities/api/evaluations-promotions-request.entity';
import { EvaluationsPromotions } from 'src/evaluations/entities/database/info/promotions.entity';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';
import { EvaluationsService } from '../evaluations.service';
import { PositionsService } from '../../../users/services/positions/positions.service';
import HttpResponse from 'src/interfaces/http.interface';
import { Messages } from 'src/common/messages';
import { UsersService } from '../../../users/services/users.service';
import dateDefault from 'src/common/dateDefault';

@Injectable()
export class EvaluationsPromotionsService extends ServicesPropierties implements IServices<EvaluationsPromotions, CreateEvaluationsPromotions, UpdateEvaluationsPromotions> {
    constructor(
        @InjectRepository(EvaluationsPromotions) private promotionsRepo: Repository<EvaluationsPromotions>,
        private evaluationsServices: EvaluationsService,
        private positionServices: PositionsService,
        private userServices: UsersService,
    ) {
        super('Evaluations Promotions', [
            'evaluations',
            'position_propouse',
            'position_approved',
            'user_evaluated',
            'user_approved'
        ])
    }

    findAll(): Promise<HttpResponse<EvaluationsPromotions[]>> {
        return new Promise<HttpResponse<EvaluationsPromotions[]>>(async (resolve, reject) => {
            try {
                const promotions = await this.promotionsRepo.find({
                    relations: this.relationsTable
                })
                //Si no hay erorres devolvemos
                resolve({ body: promotions, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<EvaluationsPromotions>> {
        return new Promise<HttpResponse<EvaluationsPromotions>>(async (resolve, reject) => {
            try {
                const promotion = await this.promotionsRepo.findOne({
                    where: { 'evaluation_promotion_id': columnId },
                    relations: this.relationsTable
                })
                //Revisamos si existe
                if (!promotion) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST);
                resolve({ body: promotion, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: CreateEvaluationsPromotions): Promise<HttpResponse<EvaluationsPromotions>> {
        return new Promise<HttpResponse<EvaluationsPromotions>>(async (resolve, reject) => {
            try {
                const createPromotions = this.promotionsRepo.create(payload)
                //Acomodamos las relaciones
                createPromotions.evaluations = (await this.evaluationsServices.findOne(payload.evaluation_id)).body
                createPromotions.position_propouse = (await this.positionServices.findOne(payload.position_propouse_id)).body
                if (payload.position_approved_id) createPromotions.position_approved = (await this.positionServices.findOne(payload.position_approved_id)).body
                if (payload.approved_by_id) createPromotions.user_approved = (await this.userServices.findOne(payload.approved_by_id)).body
                createPromotions.user_evaluated = (await this.userServices.findOne(payload.user_evaluated_id)).body
                //Fecha por defecto
                if (!payload.promotion_date) createPromotions.promotion_date = dateDefault()
                //Guardamos
                this.promotionsRepo.save(createPromotions)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    update(columnId: number, payload: UpdateEvaluationsPromotions): Promise<HttpResponse<EvaluationsPromotions>> {
        return new Promise<HttpResponse<EvaluationsPromotions>>(async (resolve, reject) => {
            try {
                //Revisamos si existe
                const promotion = (await this.findOne(columnId)).body
                //Si existe acomodamos el update
                const updatePromotion = this.promotionsRepo.merge(promotion, payload)
                //Acomodamos las relaciones
                if (payload.evaluation_id) updatePromotion.evaluations = (await this.evaluationsServices.findOne(payload.evaluation_id)).body
                if (payload.position_propouse_id) updatePromotion.position_propouse = (await this.positionServices.findOne(payload.position_propouse_id)).body
                if (payload.position_approved_id) updatePromotion.position_approved = (await this.positionServices.findOne(payload.position_approved_id)).body
                if (payload.approved_by_id) updatePromotion.user_approved = (await this.userServices.findOne(payload.approved_by_id)).body
                if (payload.user_evaluated_id) updatePromotion.user_evaluated = (await this.userServices.findOne(payload.user_evaluated_id)).body
                //guardamos
                this.promotionsRepo.save(updatePromotion)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
