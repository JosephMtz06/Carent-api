import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { UsersAddressParishes } from 'src/users/entities/database/info-users/address.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AddressService extends ServicesPropierties implements IServices<UsersAddressParishes, undefined, undefined> {

    constructor(@InjectRepository(UsersAddressParishes) private addressRepo: Repository<UsersAddressParishes>) {
        super('Users Address', [
            'address_municipalities',
            'address_municipalities.address_states'
        ])
    }

    findAll(): Promise<HttpResponse<UsersAddressParishes[]>> {
        return new Promise<HttpResponse<UsersAddressParishes[]>>(async (resolve, reject) => {
            try {
                const adresses = await this.addressRepo.find({ relations: this.relationsTable })
                resolve({ body: adresses, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<UsersAddressParishes>> {
        return new Promise<HttpResponse<UsersAddressParishes>>(async (resolve, reject) => {
            try {
                const address = await this.addressRepo.findOne({
                    where: { 'parish_id': columnId },
                    relations: this.relationsTable
                })
                if (!address) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: address, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
