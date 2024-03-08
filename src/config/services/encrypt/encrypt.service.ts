import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { createCipheriv, createDecipheriv, randomBytes } from 'crypto';

//Local import
import { ControlEncrypts } from 'src/config/entities/encrypt.entity';
import HttpResponse from 'src/interfaces/http.interface';
import { ICreateEncrypt } from 'src/interfaces/encrypt.interface';
import { Messages } from 'src/common/messages';

@Injectable()
export class EncryptService {
    constructor(@InjectRepository(ControlEncrypts) private encryptRepo: Repository<ControlEncrypts>) { }

    /**
     * Metodo que retorna el ultimo valor del Key e Iv de encrypts
     * @returns Retorna un objeto con la información del response de tipo {body: HttpBody, message: string}
     */
    showLast(): Promise<HttpResponse<ControlEncrypts>> {
        return new Promise<HttpResponse<ControlEncrypts>>(async (resolve, reject) => {
            try {
                const encrypts = await this.encryptRepo.find({
                    order: {
                        "encrypt_id": 'DESC'
                    }
                })
                if (encrypts.length === 0) throw new HttpException(Messages.EMPTY_TABLE, HttpStatus.BAD_REQUEST)
                //Si no hay error retornamos
                resolve({ body: encrypts[0], message: Messages.SHOW_DATA + 'control_encrypts' })
            } catch (error) {
                reject(error)
            }
        })
    }

    /**
     * Metodo que inserta un nuevo valor a los Key e Iv
     * @returns Retorna un objeto de confirmacion de tipo {message: string}
     */
    insertEncryptInfo(): Promise<HttpResponse<ControlEncrypts>> {
        return new Promise<HttpResponse<ControlEncrypts>>(async (resolve, reject) => {
            try {
                const paramsNewEncrypt: ICreateEncrypt = {
                    encrypt_key: randomBytes(32),
                    encrypt_iv: randomBytes(16)
                }
                //Registramos
                const newEncrypt = this.encryptRepo.create(paramsNewEncrypt)
                this.encryptRepo.save(newEncrypt)
                resolve({ message: Messages.CREATED_ROW })
            } catch (error) {
                reject(error)
            }
        })
    }

    /**
     * Encripta la data en formato AES
     * @param data Cadena de caracteres a encriptar
     * @returns Devuelve una promesa con la cadena de caracteres encriptada
     */
    encryptData(data: string): Promise<string> {
        return new Promise<string>(async (resolve, reject) => {
            try {
                const { encrypt_iv, encrypt_key } = (await this.showLast()).body as ControlEncrypts
                const dataEncrypt = createCipheriv('aes-256-cbc', encrypt_key, encrypt_iv)
                const cipher = dataEncrypt.update(data, 'utf-8')
                const encripter = Buffer.concat([cipher, dataEncrypt.final()])
                //Si no hay errores retornamos
                resolve(encripter.toString('base64'))
            } catch (error) {
                reject(error)
            }
        })
    }

    /**
     * Desencripta la data en formato AES
     * @param data Cadena de caracteres encriptada a desencriptar
     * @returns Retorna una promesa con la cadena de caracteres desencriptada
     */
    decryptData(data: Buffer): Promise<string> {
        return new Promise<string>(async (resolve, reject) => {
            try {
                const { encrypt_iv, encrypt_key } = (await this.showLast()).body as ControlEncrypts
                const dataEncrypt = createDecipheriv('aes-256-cbc', encrypt_key, encrypt_iv)
                const decipher = dataEncrypt.update(data)
                const decripter = Buffer.concat([decipher, dataEncrypt.final()])
                //Si no hay errores retornamos
                resolve(decripter.toString('utf-8'))
            } catch (error) {
                reject(error)
            }
        })
    }
}
