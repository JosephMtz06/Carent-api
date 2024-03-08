import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

//Local import
import { Config, CreateConfig, UpdateConfig } from 'src/config/entities/config.entity';
import HttpResponse from 'src/interfaces/http.interface';
import IShowConfigTable from 'src/interfaces/config.interface';
import { Messages } from 'src/common/messages';
import { EncryptService } from './encrypt/encrypt.service';

@Injectable()
export class ConfigService {
    constructor(private encryptService: EncryptService, @InjectRepository(Config) private configRepo: Repository<Config>) { }

    /**
     * Devuelve la información de configuracion de la pagina
     * @returns Retorna una promesa con la respuesta en formato {body: IShowConfigTable[], message:string}
     */
    showAll(): Promise<HttpResponse<IShowConfigTable[]>> {
        return new Promise<HttpResponse<IShowConfigTable[]>>(async (resolve, reject) => {
            try {
                const dataConfig = await this.configRepo.find()
                const configShowData: IShowConfigTable[] = []
                for (let config of dataConfig) {
                    configShowData.push({
                        ...config,
                        config_value: await this.encryptService.decryptData(config.config_value)
                    })
                }
                resolve({ body: configShowData, message: Messages.SHOW_DATA + 'config' })
            } catch (error) {
                reject(error)
            }
        })
    }

    /**
     * Metodo que actualiza la informacion de una opcion de configuracion
     * @param configId Id de la configuracion
     * @param payload Informacion a cambiar en tipado UpdateConfig
     * @returns Retorna una promesa con la respuesta en formato {message:string} 
     */
    updateConfig(configId: number, payload: UpdateConfig): Promise<HttpResponse<IShowConfigTable>> {
        return new Promise<HttpResponse<IShowConfigTable>>(async (resolve, reject) => {
            try {
                const configInfo = await this.configRepo.findOne({ where: { config_id: configId } })
                if (!configInfo) throw new HttpException(Messages.NOT_FOUND_ROW, HttpStatus.BAD_REQUEST)
                //En caso que encuentre la variable
                const updateConfig = this.configRepo.merge(configInfo, {
                    ...payload,
                    config_value: Buffer.from(await this.encryptService.encryptData(payload.config_value), 'base64')
                })
                this.configRepo.save(updateConfig)
                resolve({ message: Messages.UPDATE_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    insertConfig(payload: CreateConfig): Promise<HttpResponse<IShowConfigTable>> {
        return new Promise<HttpResponse<IShowConfigTable>>(async (resolve, reject) => {
            try {
                const existDescription = await this.configRepo.findOne({ where: { config_description: payload.config_description } })
                if (existDescription) throw new HttpException(Messages.DUPLICATED_ROW, HttpStatus.BAD_REQUEST)
                const createConfig = this.configRepo.create({
                    ...payload,
                    config_value: Buffer.from(await this.encryptService.encryptData(payload.config_value), 'base64')
                })
                //Si no hay errores registramos
                this.configRepo.save(createConfig)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }
}
