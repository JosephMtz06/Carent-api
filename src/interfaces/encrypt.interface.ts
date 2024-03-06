import { ControlEncrypts } from "src/config/entities/encrypt.entity";

export default interface IEncryptParams {
    data: string,
    iv: string,
    key: string
}

export interface ICreateEncrypt extends Omit<ControlEncrypts, 'encrypt_id'> { }
export interface IDecryptParams extends IEncryptParams { }