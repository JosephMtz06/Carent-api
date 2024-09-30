import { OmitType, PartialType } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsDateString, IsEmail, IsEmpty, IsNotEmpty, IsNotEmptyObject, IsNumber, IsNumberString, IsOptional, IsPhoneNumber, IsString, ValidateNested } from "class-validator";
import { ICreateContactUsers, ICreateIdentityUsers, ICreateUsers } from "src/interfaces/users.interface";

export class CreateContactUser implements ICreateContactUsers {
    @IsNotEmpty()
    @IsEmail()
    primary_mail: string;
    @IsOptional()
    @IsString()
    secondary_mail?: string;
    @IsNotEmpty()
    @IsNumberString()
    primary_phone: string;
    @IsOptional()
    @IsString()
    secondary_phone?: string;
}

export class CreateIdentityUser implements ICreateIdentityUsers {
    @IsNotEmpty()
    @IsNumber()
    identity_type_id: number;
    @IsNotEmpty()
    @IsString()
    identity_number: string;
}

export class CreateUser implements ICreateUsers {
    @IsNotEmpty()
    @IsNumberString()
    user_code: string;
    @IsNotEmpty()
    @IsString()
    password: string;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    time_change_password?: string;
    @IsNotEmpty()
    @IsString()
    first_name: string;
    @IsOptional()
    @IsString()
    second_name?: string;
    @IsNotEmpty()
    @IsString()
    first_surname: string;
    @IsOptional()
    @IsString()
    second_surname?: string;
    @IsNotEmpty()
    @IsDateString()
    birthday: string;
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
    admission_date?: string;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    departure_date?: string;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    login_date?: string;
    @IsOptional()
    @IsNotEmpty()
    @IsNumber()
    is_admin?: number
    @IsNotEmpty()
    @IsNumber()
    status_id: number;
    @IsNotEmptyObject()
    @IsNotEmpty()
    @ValidateNested()
    @Type(() => CreateContactUser)
    contact: CreateContactUser;
    @IsNotEmptyObject()
    @IsNotEmpty()
    @ValidateNested()
    @Type(() => CreateIdentityUser)
    identity: CreateIdentityUser;
}

export class UpdateContact extends PartialType(CreateContactUser) { }
export class UpdateIdentity extends PartialType(CreateIdentityUser) { }

export class UpdateUser extends PartialType(OmitType(CreateUser, ['contact', 'identity', 'user_code'])) {
    @IsOptional()
    @IsNotEmptyObject()
    @IsNotEmpty()
    @ValidateNested()
    @Type(() => UpdateContact)
    contact?: UpdateContact;
    @IsOptional()
    @IsNotEmptyObject()
    @IsNotEmpty()
    @ValidateNested()
    @Type(() => UpdateIdentity)
    identity?: UpdateIdentity;
}