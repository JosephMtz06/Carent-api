import { PartialType } from "@nestjs/swagger";
import { IsDateString, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { ICreateUsers } from "src/interfaces/users.interface";

export class CreateUser implements ICreateUsers {
    @IsNotEmpty()
    @IsString()
    user_code: string;
    @IsNotEmpty()
    @IsString()
    password: string;
    @IsNotEmpty()
    @IsDateString()
    time_change_password?: Date;
    @IsNotEmpty()
    @IsString()
    first_name: string;
    @IsNotEmpty()
    @IsString()
    second_name?: string;
    @IsNotEmpty()
    @IsString()
    first_surname: string;
    @IsNotEmpty()
    @IsString()
    second_surname?: string;
    @IsNotEmpty()
    @IsDateString()
    birthday: Date;
    @IsNotEmpty()
    @IsNumber()
    position_id: number;
    @IsNotEmpty()
    @IsNumber()
    department_id: number;
    @IsNotEmpty()
    @IsNumber()
    parish_id: number;
    @IsNotEmpty()
    @IsDateString()
    admission_date?: Date;
    @IsNotEmpty()
    @IsDateString()
    departure_date?: Date;
    @IsNotEmpty()
    @IsDateString()
    login_date?: Date;
    @IsNotEmpty()
    @IsNumber()
    status_id: number;
}

export class UpdateUser extends PartialType(CreateUser) { }