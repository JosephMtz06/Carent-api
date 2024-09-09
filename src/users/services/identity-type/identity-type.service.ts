import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { UsersIdentityType } from 'src/users/entities/database/info-users/identity.entity';
import { Repository } from 'typeorm';

@Injectable()
export class IdentityTypeService extends ServicesPropierties implements IServices<UsersIdentityType, undefined, undefined> {

    constructor(@InjectRepository(UsersIdentityType) private identityTypeRepo: Repository<UsersIdentityType>) {
        super('Users Identity Type')
    }

    findAll(): Promise<HttpResponse<UsersIdentityType[]>> {
        return new Promise<HttpResponse<UsersIdentityType[]>>(async (resolve, reject) => {
            try {
                const identitiesType = await this.identityTypeRepo.find()
                //Devolvemos
                resolve({ body: identitiesType, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<UsersIdentityType>> {
        return new Promise<HttpResponse<UsersIdentityType>>(async (resolve, reject) => {
            try {
                const identityType = await this.identityTypeRepo.findOne({ where: { 'identity_type_id': columnId } })
                if (!identityType) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: identityType, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
