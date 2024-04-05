import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { UsersHierarchyDepartments } from 'src/users/entities/database/hierarchies/departments-hierarchy.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DepartmentsService extends ServicesPropierties implements IServices<UsersHierarchyDepartments, undefined, undefined> {

    constructor(@InjectRepository(UsersHierarchyDepartments) private departmentRepo: Repository<UsersHierarchyDepartments>) {
        super('Users Departments', ['status'])
    }

    findAll(): Promise<HttpResponse<UsersHierarchyDepartments[]>> {
        return new Promise<HttpResponse<UsersHierarchyDepartments[]>>(async (resolve, reject) => {
            try {
                const departments = await this.departmentRepo.find({ relations: this.relationsTable })
                ////
                resolve({ body: departments, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<UsersHierarchyDepartments>> {
        return new Promise<HttpResponse<UsersHierarchyDepartments>>(async (resolve, reject) => {
            try {
                const department = await this.departmentRepo.findOne({
                    where: { 'department_id': columnId },
                    relations: this.relationsTable
                })
                if (!department) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: department, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
