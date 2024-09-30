import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-local";

//Local Import
import { AuthService } from "../services/auth.service";
import HttpResponse from "src/interfaces/http.interface";
import { Messages } from "src/common/messages";
import { Users } from "src/users/entities/database/users.entity";

//Env
import * as dotenv from 'dotenv'
import { UsersService } from "src/users/services/users.service";
dotenv.config()

@Injectable()
export class CarentStrategy extends PassportStrategy(Strategy, 'local') {
    constructor(private authService: AuthService, private userService: UsersService) { super({ usernameField: 'user_code' }) }

    validate(userCode: string, password: string): Promise<HttpResponse<Users>> {
        return new Promise<HttpResponse<Users>>(async (resolve, reject) => {
            try {
                const inactiveField = process.env['INACTIVE_FIELD'].toLowerCase();
                const departureField = process.env['DEPARTURE_FIELD'].toLowerCase();

                const user = await this.authService.validateUser(userCode, password)
                //Si hay datos invalidos, no se le da acceso
                if (!user) throw new UnauthorizedException(Messages.AUTH_ERROR);
                //Si el usuario esta inactivo o egresado, no se le da acceso
                if (user.status.status_description.toLowerCase() === inactiveField || user.status.status_description.toLowerCase() == departureField)
                    throw new UnauthorizedException(Messages.AUTH_UNAUTHORIZED)
                //Actualizamos la fecha de sesion
                await this.userService.update(user.user_id, { login_date: new Date().toISOString().split('T')[0] })
                resolve({ body: user, message: Messages.AUTH_SUCCESS })
            } catch (error) {
                reject(error)
            }
        })
    }
}