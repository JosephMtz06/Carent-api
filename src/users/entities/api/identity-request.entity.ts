import { PartialType } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString } from "class-validator";
import { ICreateIdentityUsers } from "src/interfaces/users.interface";

export class CreateIdentityUser implements ICreateIdentityUsers {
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

export class UpdateIdentityUser extends PartialType(CreateIdentityUser) { }