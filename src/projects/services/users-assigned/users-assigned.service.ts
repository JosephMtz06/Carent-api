import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { CreateProjectAssigned, UpdateProjectAssigned } from 'src/projects/entities/api/assigned-request.entity';
import { ProjectsUsersAssigned } from 'src/projects/entities/database/assigned/users-assigned.entity';
import { Repository } from 'typeorm';
import { DepartmentsAssignedService } from '../departments-assigned/departments-assigned.service';
import { UsersService } from 'src/users/services/users.service';
import { StatusService } from 'src/config/services/status/status.service';

@Injectable()
export class UsersAssignedService extends ServicesPropierties implements IServices<ProjectsUsersAssigned, CreateProjectAssigned, UpdateProjectAssigned> {
    constructor(
        @InjectRepository(ProjectsUsersAssigned) private userAssignedRepo: Repository<ProjectsUsersAssigned>,
        private departmentAssignedService: DepartmentsAssignedService,
        private userService: UsersService,
        private statusService: StatusService
    ) {
        super('Users Assigned', [
            'department_assigned',
            'department_assigned.department',
            'department_assigned.project',
            'user',
            'status'
        ])
    }

    findAll(): Promise<HttpResponse<ProjectsUsersAssigned[]>> {
        return new Promise<HttpResponse<ProjectsUsersAssigned[]>>(async (resolve, reject) => {
            try {
                const usersAssigned = await this.userAssignedRepo.find({ relations: this.relationsTable })
                //Devolvemos
                resolve({ body: usersAssigned, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findAllUser(columnId: number): Promise<HttpResponse<ProjectsUsersAssigned[]>> {
        return new Promise<HttpResponse<ProjectsUsersAssigned[]>>(async (resolve, reject) => {
            try {
                const usersAssigned = await this.userAssignedRepo.find({
                    where: {
                        'user': {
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

    findOne(columnId: number): Promise<HttpResponse<ProjectsUsersAssigned>> {
        return new Promise<HttpResponse<ProjectsUsersAssigned>>(async (resolve, reject) => {
            try {
                const userAssigned = await this.userAssignedRepo.findOne({
                    where: { 'user_assigned_id': columnId },
                    relations: this.relationsTable
                })
                //Revisamos si existe
                if (!userAssigned) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: userAssigned, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: CreateProjectAssigned): Promise<HttpResponse<ProjectsUsersAssigned>> {
        return new Promise<HttpResponse<ProjectsUsersAssigned>>(async (resolve, reject) => {
            try {
                const createUserAssigned = this.userAssignedRepo.create(payload)
                //Acomodamos las relaciones
                createUserAssigned.department_assigned = (await this.departmentAssignedService.findOne(payload.department_assigned_id)).body
                createUserAssigned.user = (await this.userService.findOne(payload.user_id)).body
                createUserAssigned.status = (await this.statusService.findOne(payload.status_id)).body
                //Guardamos la relacion
                this.userAssignedRepo.save(createUserAssigned)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    update(columnId: number, payload: UpdateProjectAssigned): Promise<HttpResponse<ProjectsUsersAssigned>> {
        return new Promise<HttpResponse<ProjectsUsersAssigned>>(async (resolve, reject) => {
            try {
                //Revisamos si existe
                const userAssigned = (await this.findOne(columnId)).body
                //Acomodamos el update
                const updateUserAssigned = this.userAssignedRepo.merge(userAssigned, payload)
                updateUserAssigned.department_assigned = (await this.departmentAssignedService.findOne(payload.department_assigned_id)).body
                updateUserAssigned.user = (await this.userService.findOne(payload.user_id)).body
                updateUserAssigned.status = (await this.statusService.findOne(payload.status_id)).body
                //Guardamos la relacion
                this.userAssignedRepo.save(updateUserAssigned)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    /**
     * Metodo que elimina una asignacion de usuario
     * @param columnId ID del usuario asignado
     */
    delete(columnId: number): Promise<HttpResponse<ProjectsUsersAssigned>> {
        return new Promise<HttpResponse<ProjectsUsersAssigned>>(async (resolve, reject) => {
            try {
                const userAssigned = (await this.findOne(columnId)).body
                //Si la encuentra, borramos
                await this.userAssignedRepo.delete(userAssigned.user_assigned_id)
                resolve({ message: Messages.DELETE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
