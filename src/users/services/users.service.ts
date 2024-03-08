import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

//Local imports
import HttpResponse from 'src/interfaces/http.interface';
import IServices from 'src/interfaces/services.interface';
import { Messages } from 'src/common/messages';
import { Users } from '../entities/database/users.entity';
import { CreateUser, UpdateUser } from '../entities/api/users-request.entity';
import { EncryptService } from 'src/config/services/encrypt/encrypt.service';
import { StatusService } from 'src/config/services/status/status.service';
import { PositionsService } from './positions/positions.service';
import { DepartmentsService } from './departments/departments.service';
import { AddressService } from './address/address.service';

@Injectable()
export class UsersService implements IServices<Users, CreateUser, UpdateUser> {
    table = 'users'
    constructor(
        @InjectRepository(Users) private userRepo: Repository<Users>,
        private positionService: PositionsService,
        private departmentService: DepartmentsService,
        private addressService: AddressService,
        private encryptService: EncryptService,
        private statusService: StatusService,
    ) { }


    findAll(): Promise<HttpResponse<Users[]>> {
        return new Promise<HttpResponse<Users[]>>(async (resolve, reject) => {
            try {
                const users = await this.userRepo.find({
                    relations: [
                        "hierarchy_positions",
                        "hierarchy_departments",
                        "address_parishes",
                        "contact",
                        "identity",
                        "status"
                    ]
                })
                resolve({ body: users, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<Users>> {
        return new Promise<HttpResponse<Users>>(async (resolve, reject) => {
            try {
                const user = await this.userRepo.findOne({
                    where: { 'user_id': columnId },
                    relations: [
                        "hierarchy_positions",
                        "hierarchy_departments",
                        "address_parishes",
                        "contact",
                        "identity",
                        "status"
                    ]
                })
                if (!user) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: user, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    create(payload: CreateUser): Promise<HttpResponse<Users>> {
        return new Promise<HttpResponse<Users>>(async (resolve, reject) => {
            try {
                const user = await this.userRepo.findOne({ where: { 'user_code': payload.user_code } })
                if (user) throw new HttpException(Messages.DUPLICATED_ROW, HttpStatus.BAD_REQUEST)
                // const createUser = this.userRepo.create({
                //     ...payload,
                //     'password': Buffer.from(await this.encryptService.encryptData(payload.password), 'base64')
                // })
                // //Acomodamos las relaciones
                // createUser.status = (await this.statusService.findOne(payload.status_id)).body
                // createUser.hierarchy_positions = (await this.positionService.findOne(payload.position_id)).body;
                // createUser.hierarchy_departments = (await this.departmentService.findOne(payload.department_id)).body;
                // createUser.address_parishes = (await this.addressService.findOne(payload.parish_id)).body;
                // //Guardamos
                // this.userRepo.save(createUser)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    update(columnId: number, payload: UpdateUser): Promise<HttpResponse<Users>> {
        return new Promise<HttpResponse<Users>>(async (resolve, reject) => {
            try {
                //Verificamos si el usuario existe
                const user = (await this.findOne(columnId)).body
                //Si existe hacemos el merge
                // const updateUser = this.userRepo.merge(
                //     user,
                //     {
                //         ...payload, password: Buffer.from(await this.encryptService.encryptData(payload.password), 'base64')
                //     })
                // //Acomodamos las relaciones
                // updateUser.status = (await this.statusService.findOne(payload.status_id)).body
                // updateUser.hierarchy_positions = (await this.positionService.findOne(payload.position_id)).body;
                // updateUser.hierarchy_departments = (await this.departmentService.findOne(payload.department_id)).body;
                // updateUser.address_parishes = (await this.addressService.findOne(payload.parish_id)).body;
                // //Guardamos
                // this.userRepo.save(updateUser)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
