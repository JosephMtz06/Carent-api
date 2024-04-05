import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Messages } from 'src/common/messages';
import { ControlNivelsPosition } from 'src/config/entities/nivel-position.entity';
import HttpResponse from 'src/interfaces/http.interface';
import IServices, { ServicesPropierties } from 'src/interfaces/services.interface';
import { Repository } from 'typeorm';

@Injectable()
export class NivelsPositionService extends ServicesPropierties implements IServices<ControlNivelsPosition, undefined, undefined> {
    constructor(@InjectRepository(ControlNivelsPosition) private nivelRepo: Repository<ControlNivelsPosition>) {
        super('control_nivels_position')
    }

    findAll(): Promise<HttpResponse<ControlNivelsPosition[]>> {
        return new Promise<HttpResponse<ControlNivelsPosition[]>>(async (resolve, reject) => {
            try {
                const nivels = await this.nivelRepo.find()
                resolve({ body: nivels, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }

    findOne(columnId: number): Promise<HttpResponse<ControlNivelsPosition>> {
        return new Promise<HttpResponse<ControlNivelsPosition>>(async (resolve, reject) => {
            try {
                const nivel = await this.nivelRepo.findOne({ where: { 'nivel_id': columnId } })
                if (!nivel) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                resolve({ body: nivel, message: Messages.SHOW_DATA + this.table })
            } catch (error) {
                reject(error)
            }
        })
    }
}
