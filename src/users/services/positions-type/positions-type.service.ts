import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { UsersPositionType } from 'src/users/entities/database/hierarchies/position-hierarchy.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PositionsTypeService extends ServicesPropierties implements IServices<UsersPositionType, undefined, undefined> {
    constructor(@InjectRepository(UsersPositionType) private userPoRepo: Repository<UsersPositionType>) {
        super('Positions Type')
    }

    findAll(): Promise<HttpResponse<UsersPositionType[]>> {
        return new Promise<HttpResponse<UsersPositionType[]>>(async (resolve, reject) => {
            try {
                const positionsT = await this.userPoRepo.find()
                //Devolvemos
                resolve({ body: positionsT, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<UsersPositionType>> {
        return new Promise<HttpResponse<UsersPositionType>>(async (resolve, reject) => {
            try {
                const positionT = await this.userPoRepo.findOne({ where: { 'position_type_id': columnId } })
                if (!positionT) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                //Devolvemos
                resolve({ body: positionT, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
