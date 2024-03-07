import { PartialType } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString } from "class-validator";
import { ICreateContactUsers } from "src/interfaces/users.interface";

export class CreateContactUser implements ICreateContactUsers {
    @IsNotEmpty()
    @IsNumber()
    user_id: number;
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

export class UpdateContactUser extends PartialType(CreateContactUser) { }