import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-local";
import { AuthService } from "../services/auth.service";
import HttpResponse from "src/interfaces/http.interface";
import { Messages } from "src/common/messages";
import { Users } from "src/users/entities/database/users.entity";

@Injectable()
export class CarentStrategy extends PassportStrategy(Strategy, 'local') {
    constructor(private authService: AuthService) { super({ usernameField: 'user_code' }) }

    validate(userCode: string, password: string): Promise<HttpResponse<Users>> {
        return new Promise<HttpResponse<Users>>(async (resolve, reject) => {
            try {
                const user = await this.authService.validateUser(userCode, password)
                console.log(user)
                if (!user) throw new UnauthorizedException(Messages.AUTH_ERROR)
                resolve({ body: user, message: Messages.AUTH_SUCCESS })
            } catch (error) {
                reject(error)
            }
        })
    }
}