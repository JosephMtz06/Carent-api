import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Messages } from 'src/common/messages';
import HttpResponse from 'src/interfaces/http.interface';
import IServices from 'src/interfaces/services.interface';
import { UsersHierarchyPositions } from 'src/users/entities/database/hierarchies/position-hierarchy.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PositionsService implements IServices<UsersHierarchyPositions, undefined, undefined> {
    table: string = "Users Positions";

    constructor(@InjectRepository(UsersHierarchyPositions) private positionRepo: Repository<UsersHierarchyPositions>) { }

    findAll(): Promise<HttpResponse<UsersHierarchyPositions[]>> {
        return new Promise<HttpResponse<UsersHierarchyPositions[]>>(async (resolve, reject) => {
            try {
                const positions = await this.positionRepo.find({
                    relations: [
                        "position_type",
                        "nivel",
                        "status"
                    ]
                })
                /////
                resolve({ body: positions, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<UsersHierarchyPositions>> {
        return new Promise<HttpResponse<UsersHierarchyPositions>>(async (resolve, reject) => {
            try {
                const position = await this.positionRepo.findOne({
                    where: { 'position_id': columnId },
                    relations: [
                        "position_type",
                        "nivel",
                        "status"
                    ]
                })
                if (!position) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                ///
                resolve({ body: position, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
