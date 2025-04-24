import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

//Local imports
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Messages } from 'src/common/messages';
import { Users } from '../entities/database/users.entity';
import { CreateContactUser, CreateIdentityUser, CreateUser, UpdateContact, UpdateIdentity, UpdateUser } from '../entities/api/users-request.entity';
import { EncryptService } from 'src/config/services/encrypt/encrypt.service';
import { StatusService } from 'src/config/services/status/status.service';
import { PositionsService } from './positions/positions.service';
import { DepartmentsService } from './departments/departments.service';
import { AddressService } from './address/address.service';
import { IdentityTypeService } from './identity-type/identity-type.service';
import { ControlStatus } from 'src/config/entities/status.entity';
import { UsersHierarchyPositions } from '../entities/database/hierarchies/position-hierarchy.entity';
import { UsersHierarchyDepartments } from '../entities/database/hierarchies/departments-hierarchy.entity';
import { UsersAddressParishes } from '../entities/database/info-users/address.entity';
import { UsersContact } from '../entities/database/info-users/contact.entity';
import { UsersIdentity } from '../entities/database/info-users/identity.entity';
import dateDefault from 'src/common/dateDefault';

@Injectable()
export class UsersService extends ServicesPropierties implements IServices<Users, CreateUser, UpdateUser> {

    constructor(
        @InjectRepository(Users) private userRepo: Repository<Users>,
        private positionService: PositionsService,
        private departmentService: DepartmentsService,
        private addressService: AddressService,
        private encryptService: EncryptService,
        private identityTypeService: IdentityTypeService,
        private statusService: StatusService,
    ) {
        super('users', [
            "hierarchy_positions",
            "hierarchy_positions.nivel",
            "hierarchy_departments",
            "address_parishes",
            "address_parishes.address_municipalities",
            "address_parishes.address_municipalities.address_states",
            "contact",
            "identity",
            "identity.identity_type",
            "status"
        ])
    }


    findAll(): Promise<HttpResponse<Users[]>> {
        return new Promise<HttpResponse<Users[]>>(async (resolve, reject) => {
            try {
                const users = await this.userRepo.find({
                    relations: this.relationsTable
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
                    relations: this.relationsTable
                })
                if (!user) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: user, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findPerCode(columnCode: string): Promise<HttpResponse<Users>> {
        return new Promise<HttpResponse<Users>>(async (resolve, reject) => {
            try {
                const user = await this.userRepo.findOne({
                    where: { 'user_code': columnCode },
                    relations: [
                        "hierarchy_positions",
                        "hierarchy_departments",
                        "hierarchy_positions.position_type",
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
                const createUser = this.userRepo.create({
                    ...payload,
                    'password': Buffer.from(await this.encryptService.encryptData(payload.password), 'base64')
                })
                //Acomodamos las relaciones
                createUser.status = await this.statusInfo(payload.status_id)
                createUser.hierarchy_positions = await this.positionInfo(payload.position_id);
                createUser.hierarchy_departments = await this.departmentInfo(payload.department_id);
                createUser.address_parishes = await this.addressInfo(payload.parish_id);
                createUser.contact = this.contactRelation(payload.contact)
                createUser.identity = await this.identityRelation(payload.identity)
                //Acomodamos las fechas por defecto
                if (!payload.time_change_password) createUser.time_change_password = dateDefault(90);
                if (!payload.admission_date) createUser.admission_date = dateDefault();
                if (!payload.login_date) createUser.login_date = dateDefault();
                //Guardamos
                this.userRepo.save(createUser)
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
                //Nos aseguramos antes de que password no pueda ser undefined
                const password = typeof payload.password === 'undefined'
                    ? { password: user.password }
                    : { password: Buffer.from(await this.encryptService.encryptData(payload.password), 'base64') }
                //Una vez nos aseguramos, si hacemos el merge
                const updateUser = this.userRepo.merge(
                    user, { ...payload, ...password })
                //Acomodamos las relaciones
                if (payload.status_id) updateUser.status = await this.statusInfo(payload.status_id)
                if (payload.position_id) updateUser.hierarchy_positions = await this.positionInfo(payload.position_id);
                if (payload.department_id) updateUser.hierarchy_departments = await this.departmentInfo(payload.department_id);
                if (payload.parish_id) updateUser.address_parishes = await this.addressInfo(payload.parish_id);
                if (payload.contact) updateUser.contact = this.contactRelation(payload.contact as CreateContactUser, updateUser.user_id)
                if (payload.identity) updateUser.identity = await this.identityRelation(payload.identity as CreateIdentityUser, updateUser.user_id)
                //Guardamos
                this.userRepo.save(updateUser)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    resetAllPassword(): Promise<HttpResponse<string>> {
        return new Promise<HttpResponse<string>>(async (resolve, reject) => {
            try {
                const users = (await this.findAll()).body
                let updateUsers: Users[] = []
                for (const [pos, user] of users.entries()) {
                    updateUsers.push({
                        ...user,
                        password: Buffer.from(await this.encryptService.encryptData(user.identity.identity_number), 'base64')
                    })
                }
                //Upgradeamos
                this.userRepo.save(updateUsers)
                resolve({ message: Messages.UPDATE_ROWS })
            } catch (error) {
                reject(error)
            }
        })
    }

    async statusInfo(statusId: number): Promise<ControlStatus> {
        return (await this.statusService.findOne(statusId)).body
    }

    private async positionInfo(positionId: number): Promise<UsersHierarchyPositions> {
        return (await this.positionService.findOne(positionId)).body
    }

    private async departmentInfo(departmentId: number): Promise<UsersHierarchyDepartments> {
        return (await this.departmentService.findOne(departmentId)).body
    }

    private async addressInfo(parishId: number): Promise<UsersAddressParishes> {
        return (await this.addressService.findOne(parishId)).body
    }

    private contactRelation(contactInfo: CreateContactUser, contactId: number = null): UsersContact {
        return {
            ...contactInfo,
            contact_id: contactId,
        }
    }

    private identityRelation(identityInfo: CreateIdentityUser, identityId: number = null): Promise<UsersIdentity> {
        return new Promise<UsersIdentity>(async (resolve, reject) => {
            try {
                const identityRelation = {
                    identity_id: identityId,
                    identity_number: identityInfo.identity_number,
                    identity_type: (await this.identityTypeService.findOne(identityInfo.identity_type_id)).body
                }

                resolve(identityRelation)
            } catch (error) {
                reject(error)
            }
        })
    }
}
