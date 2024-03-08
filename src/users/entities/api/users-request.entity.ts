import { PartialType } from "@nestjs/swagger";
import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from "class-validator";
import { ICreateContactUsers, ICreateIdentityUsers, ICreateUsers } from "src/interfaces/users.interface";

class ContactUser implements ICreateContactUsers {
    @IsNotEmpty()
    @IsString()
    primary_mail: string;
    @IsNotEmpty()
    @IsString()
    secondary_mail?: string;
    @IsNotEmpty()
    @IsString()
    primary_phone: string;
    @IsNotEmpty()
    @IsString()
    secondary_phone?: string;
}

export class IdentityUser implements ICreateIdentityUsers {
    @IsNotEmpty()
    @IsNumber()
    user_id: number;
    @IsNotEmpty()
    @IsNumber()
    identity_type_id: number;
    @IsNotEmpty()
    @IsString()
    identity_number: string;
}

export class CreateUser implements ICreateUsers {
    @IsNotEmpty()
    @IsString()
    user_code: string;
    @IsNotEmpty()
    @IsString()
    password: string;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    time_change_password?: Date;
    @IsNotEmpty()
    @IsString()
    first_name: string;
    @IsOptional()
    @IsNotEmpty()
    @IsString()
    second_name?: string;
    @IsNotEmpty()
    @IsString()
    first_surname: string;
    @IsOptional()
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
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    admission_date?: Date;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    departure_date?: Date;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    login_date?: Date;
    @IsNotEmpty()
    @IsNumber()
    status_id: number;
    @ValidateNested()
    contact: ContactUser;
    @ValidateNested()
    identity: IdentityUser;
}

export class UpdateUser extends PartialType(CreateUser) { }