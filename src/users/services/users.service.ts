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

@Injectable()
export class UsersService implements IServices<Users, CreateUser, UpdateUser> {
    table = 'users'
    constructor(
        @InjectRepository(Users) private userRepo: Repository<Users>,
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
                const createUser = this.userRepo.create({
                    ...payload,
                    password: Buffer.from(await this.encryptService.encryptData(payload.password), 'base64')
                })
                //Acomodamos las relaciones
                createUser.status = (await this.statusService.findOne(payload.status_id)).body
            } catch (error) {
                reject(error)
            }
        })
    }
}
