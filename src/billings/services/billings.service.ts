import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { CreateBillings, UpdateBillings } from '../entities/api/billings-request.entity';
import { Billings } from '../entities/database/billings.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BillingsConceptsService } from './billings-concepts/billings-concepts.service';
import { BillingsIvaService } from './billings-iva/billings-iva.service';
import { BillingsIslrService } from './billings-islr/billings-islr.service';
import { BillingsIvaRetentionService } from './billings-iva-retention/billings-iva-retention.service';
import { StatusService } from '../../config/services/status/status.service';
import HttpResponse from 'src/interfaces/http.interface';
import { Messages } from 'src/common/messages';
import { ProjectsService } from '../../projects/services/projects.service';
import { UsersService } from '../../users/services/users.service';
import dateDefault from 'src/common/dateDefault';

@Injectable()
export class BillingsService extends ServicesPropierties implements IServices<Billings, CreateBillings, UpdateBillings> {
    constructor(
        @InjectRepository(Billings) private billingRepo: Repository<Billings>,
        private billConceptService: BillingsConceptsService,
        private ivaService: BillingsIvaService,
        private islrService: BillingsIslrService,
        private retentionIvaService: BillingsIvaRetentionService,
        private projectService: ProjectsService,
        private userService: UsersService,
        private statusService: StatusService
    ) {
        super('Billings', [
            "billing_cancel",
            "projects",
            "billing_concept",
            "billing_iva",
            "billing_islr",
            "billing_retention_iva",
            "users",
            "status"
        ])
    }

    findAll(): Promise<HttpResponse<Billings[]>> {
        return new Promise<HttpResponse<Billings[]>>(async (resolve, reject) => {
            try {
                const billings = await this.billingRepo.find({ relations: this.relationsTable })
                //Devolvemos
                resolve({ body: billings, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<Billings>> {
        return new Promise<HttpResponse<Billings>>(async (resolve, reject) => {
            try {
                const billing = await this.billingRepo.findOne({
                    where: { "billing_id": columnId },
                    relations: this.relationsTable
                })
                //Revisamos que exista
                if (!billing) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: billing, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findPerProject(columnId: number): Promise<HttpResponse<Billings[]>> {
        return new Promise<HttpResponse<Billings[]>>(async (resolve, reject) => {
            try {
                const billings = await this.billingRepo.find({
                    relations: this.relationsTable,
                    where: {
                        "projects": {
                            "project_id": columnId
                        }
                    },
                    order: {
                        'billing_id': 'ASC'
                    }
                })
                //Devolvemos
                resolve({ body: billings, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: CreateBillings): Promise<HttpResponse<Billings>> {
        return new Promise<HttpResponse<Billings>>(async (resolve, reject) => {
            try {
                //Preparamos la informacion
                const createBilling = this.billingRepo.create(payload)
                //Acomodamos las relaciones opcionales
                if (payload.billing_cancel_id) createBilling.billing_cancel = (await this.findOne(payload.billing_cancel_id)).body
                createBilling.billing_iva = (await this.ivaService.findOne(payload.iva_id)).body
                createBilling.billing_islr = (await this.islrService.findOne(payload.islr_id)).body
                createBilling.billing_retention_iva = (await this.retentionIvaService.findOne(payload.retention_id)).body
                //Relaciones obligatorias
                createBilling.projects = (await this.projectService.findOne(payload.project_id)).body
                createBilling.billing_concept = (await this.billConceptService.findOne(payload.bill_concept_id)).body
                createBilling.users = (await this.userService.findOne(payload.biller_id)).body
                createBilling.status = (await this.statusService.findOne(payload.status_id)).body
                //Fecha por defecto
                if (!payload.billing_date) createBilling.billing_date = dateDefault()
                //Guardamos y devolvemos
                this.billingRepo.save(createBilling)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    update(columnId: number, payload: UpdateBillings): Promise<HttpResponse<Billings>> {
        return new Promise<HttpResponse<Billings>>(async (resolve, reject) => {
            try {
                //Verificamos si existe
                const billing = (await this.findOne(columnId)).body
                //Si existe acomodamos el merge
                const updateBilling = this.billingRepo.merge(billing, payload)
                //Acomodamos las relaciones
                if (payload.billing_cancel_id) updateBilling.billing_cancel = (await this.findOne(payload.billing_cancel_id)).body
                updateBilling.projects = (await this.projectService.findOne(payload.project_id)).body
                updateBilling.billing_concept = (await this.billConceptService.findOne(payload.bill_concept_id)).body
                updateBilling.billing_iva = (await this.ivaService.findOne(payload.iva_id)).body
                updateBilling.billing_islr = (await this.islrService.findOne(payload.islr_id)).body
                updateBilling.billing_retention_iva = (await this.retentionIvaService.findOne(payload.retention_id)).body
                updateBilling.users = (await this.userService.findOne(payload.biller_id)).body
                updateBilling.status = (await this.statusService.findOne(payload.status_id)).body
                //Guardamos y devolvemos
                this.billingRepo.save(updateBilling)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
