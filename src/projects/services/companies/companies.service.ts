import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { ProjectsCompanies } from 'src/projects/entities/database/info-projects/companies.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CompaniesService extends ServicesPropierties implements IServices<ProjectsCompanies, undefined, undefined> {
    constructor(@InjectRepository(ProjectsCompanies) private companyRepo: Repository<ProjectsCompanies>) {
        super('Companies', ['status'])
    }

    findAll(): Promise<HttpResponse<ProjectsCompanies[]>> {
        return new Promise<HttpResponse<ProjectsCompanies[]>>(async (resolve, reject) => {
            try {
                const companies = await this.companyRepo.find({ relations: this.relationsTable })
                //Devolvemos si no hay errores
                resolve({ body: companies, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<ProjectsCompanies>> {
        return new Promise<HttpResponse<ProjectsCompanies>>(async (resolve, reject) => {
            try {
                const company = await this.companyRepo.findOne({
                    where: { 'company_id': columnId },
                    relations: this.relationsTable
                })
                if (!company) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                //Devolvemos
                resolve({ body: company, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
