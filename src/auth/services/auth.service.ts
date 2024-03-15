import { Injectable } from '@nestjs/common';
import { EncryptService } from 'src/config/services/encrypt/encrypt.service';
import { Users } from 'src/users/entities/database/users.entity';
import { UsersService } from 'src/users/services/users.service';

@Injectable()
export class AuthService {
    constructor(private userService: UsersService, private encryptService: EncryptService) { }

    validateUser(userCode: string, password: string): Promise<Users | null> {
        return new Promise<Users | null>(async (resolve, reject) => {
            try {
                const user = await this.userService.findPerCode(userCode)
                const passDB = await this.encryptService.decryptData(user.body.password)
                console.log(passDB, password)
                if (password !== passDB) resolve(null)
                resolve(user.body)
            } catch (error) {
                reject(error)
            }
        })
    }


}
