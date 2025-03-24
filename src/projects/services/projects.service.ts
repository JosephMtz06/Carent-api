import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Projects } from '../entities/database/projects.entity';
import { CreateProject, UpdateProject } from '../entities/api/projects-request.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import HttpResponse from 'src/interfaces/http.interface';
import { UsersService } from 'src/users/services/users.service';
import { ClientsService } from 'src/clients/services/clients.service';
import { CompaniesService } from './companies/companies.service';
import { CurrenciesService } from './currencies/currencies.service';
import { StatusService } from 'src/config/services/status/status.service';
import { Messages } from 'src/common/messages';
import dateDefault from 'src/common/dateDefault';

@Injectable()
export class ProjectsService extends ServicesPropierties implements IServices<Projects, CreateProject, UpdateProject> {
    constructor(
        @InjectRepository(Projects) private projectRepo: Repository<Projects>,
        private usersService: UsersService,
        private clientsService: ClientsService,
        private companyService: CompaniesService,
        private currencyService: CurrenciesService,
        private statusService: StatusService) {
        super("Projects", [
            'clients',
            'partner',
            'quality_partner',
            'manager',
            'currency',
            'company',
            'status'
        ])
    }

    findAll(): Promise<HttpResponse<Projects[]>> {
        return new Promise<HttpResponse<Projects[]>>(async (resolve, reject) => {
            try {
                const projects = await this.projectRepo.find({
                    relations: this.relationsTable
                })
                //Si no hay errores devolvemos
                resolve({ body: projects, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<Projects>> {
        return new Promise<HttpResponse<Projects>>(async (resolve, reject) => {
            try {
                const project = await this.projectRepo.findOne({
                    where: { 'project_id': columnId },
                    relations: this.relationsTable
                })
                //Revisamos si existe
                if (!project) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: project, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: CreateProject): Promise<HttpResponse<Projects>> {
        return new Promise<HttpResponse<Projects>>(async (resolve, reject) => {
            try {
                const createProject = this.projectRepo.create(payload)
                //Acomodamos las relaciones
                createProject.clients = (await this.clientsService.findOne(payload.client_id)).body
                createProject.partner = (await this.usersService.findOne(payload.partner_id)).body
                createProject.quality_partner = (await this.usersService.findOne(payload.quality_partner_id)).body
                createProject.manager = (await this.usersService.findOne(payload.manager_id)).body
                createProject.currency = (await this.currencyService.findOne(payload.currency_id)).body
                createProject.company = (await this.companyService.findOne(payload.company_id)).body
                createProject.status = (await this.statusService.findOne(payload.status_id)).body
                //Fecha por defecto
                if (!payload.hiring_date) createProject.hiring_date = dateDefault()
                //Guardamos los resultados
                this.projectRepo.save(createProject)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    update(columnId: number, payload: UpdateProject): Promise<HttpResponse<Projects>> {
        return new Promise<HttpResponse<Projects>>(async (resolve, reject) => {
            try {
                //Revisamos si existe proyectos
                const project = (await this.findOne(columnId)).body
                //Si existe acomodamos el update
                const updateProject = this.projectRepo.merge(project, payload)
                //Acomodamos las relaciones
                if (updateProject.clients) updateProject.clients = (await this.clientsService.findOne(payload.client_id)).body
                if (updateProject.partner) updateProject.partner = (await this.usersService.findOne(payload.partner_id)).body
                if (updateProject.quality_partner) updateProject.quality_partner = (await this.usersService.findOne(payload.quality_partner_id)).body
                if (updateProject.manager) updateProject.manager = (await this.usersService.findOne(payload.manager_id)).body
                if (updateProject.currency) updateProject.currency = (await this.currencyService.findOne(payload.currency_id)).body
                if (updateProject.company) updateProject.company = (await this.companyService.findOne(payload.company_id)).body
                if (updateProject.status) updateProject.status = (await this.statusService.findOne(payload.status_id)).body
                //Guardamos los resultados
                this.projectRepo.save(updateProject)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
