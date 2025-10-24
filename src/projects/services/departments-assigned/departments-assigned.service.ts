import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { CreateProjectDepartment, UpdateProjectDepartment } from 'src/projects/entities/api/assigned-request.entity';
import { ProjectsDepartmentsAssigned } from 'src/projects/entities/database/assigned/departments-assigned.entity';
import { Repository } from 'typeorm';
import { ProjectsService } from '../projects.service';
import { UsersService } from 'src/users/services/users.service';
import HttpResponse from 'src/interfaces/http.interface';
import { Messages } from 'src/common/messages';
import { DepartmentsService } from 'src/users/services/departments/departments.service';

@Injectable()
export class DepartmentsAssignedService extends ServicesPropierties implements IServices<ProjectsDepartmentsAssigned, CreateProjectDepartment, UpdateProjectDepartment> {
    constructor(
        @InjectRepository(ProjectsDepartmentsAssigned) private departmentAssignedRepo: Repository<ProjectsDepartmentsAssigned>,
        private departmentService: DepartmentsService,
        private projectService: ProjectsService,
        private userService: UsersService) {
        super('Departments assigned', [
            'department',
            'project',
            'project.status',
            'user'
        ])
    }

    findAll(): Promise<HttpResponse<ProjectsDepartmentsAssigned[]>> {
        return new Promise<HttpResponse<ProjectsDepartmentsAssigned[]>>(async (resolve, reject) => {
            try {
                const departmentsAssigned = await this.departmentAssignedRepo.find({ relations: this.relationsTable })
                //Devolvemos
                resolve({ body: departmentsAssigned, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findAllManager(columnId: number): Promise<HttpResponse<ProjectsDepartmentsAssigned[]>> {
        return new Promise<HttpResponse<ProjectsDepartmentsAssigned[]>>(async (resolve, reject) => {
            try {
                const usersAssigned = await this.departmentAssignedRepo.find({
                    where: {
                        "user": {
                            'user_id': columnId
                        }
                    },
                    relations: this.relationsTable
                })
                //Devolvemos
                resolve({ body: usersAssigned, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<ProjectsDepartmentsAssigned>> {
        return new Promise<HttpResponse<ProjectsDepartmentsAssigned>>(async (resolve, reject) => {
            try {
                const departmentAssigned = await this.departmentAssignedRepo.findOne({
                    where: { 'department_assigned_id': columnId },
                    relations: this.relationsTable
                })
                //Revisamos si existe
                if (!departmentAssigned) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: departmentAssigned, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: CreateProjectDepartment): Promise<HttpResponse<ProjectsDepartmentsAssigned>> {
        return new Promise<HttpResponse<ProjectsDepartmentsAssigned>>(async (resolve, reject) => {
            try {
                const createDepartmentAssigned = this.departmentAssignedRepo.create(payload)
                //Acomodamos la relaciones
                createDepartmentAssigned.department = (await this.departmentService.findOne(payload.department_id)).body
                createDepartmentAssigned.project = (await this.projectService.findOne(payload.project_id)).body
                createDepartmentAssigned.user = (await this.userService.findOne(payload.manager_id)).body
                //Guardamos
                this.departmentAssignedRepo.save(createDepartmentAssigned)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    update(columnId: number, payload: UpdateProjectDepartment): Promise<HttpResponse<ProjectsDepartmentsAssigned>> {
        return new Promise<HttpResponse<ProjectsDepartmentsAssigned>>(async (resolve, reject) => {
            try {
                //Revisamos si existe
                const departmentAssigned = (await this.findOne(columnId)).body
                //Si existe hacemos el update y acomodamos las relaciones
                const updateDepartmentAssigned = this.departmentAssignedRepo.merge(departmentAssigned, payload)
                //Acomodamos las relaciones
                updateDepartmentAssigned.department = (await this.departmentService.findOne(payload.department_id)).body
                updateDepartmentAssigned.project = (await this.projectService.findOne(payload.project_id)).body
                updateDepartmentAssigned.user = (await this.userService.findOne(payload.manager_id)).body
                //Guardamos
                this.departmentAssignedRepo.save(updateDepartmentAssigned)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    /**
     * Metodo que elimina una asignacion de departamento
     * @param columnId ID del departamento asignado
     */
    delete(columnId: number): Promise<HttpResponse<ProjectsDepartmentsAssigned>> {
        return new Promise<HttpResponse<ProjectsDepartmentsAssigned>>(async (resolve, reject) => {
            try {
                const departmentAssigned = (await this.findOne(columnId)).body
                //Si la encuentra, borramos
                await this.departmentAssignedRepo.delete(departmentAssigned.department_assigned_id)
                resolve({ message: Messages.DELETE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
