import { OmitType, PartialType } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsNumber, IsNumberString, IsOptional, IsPhoneNumber, IsString } from "class-validator";
import { ICreateClients } from "src/interfaces/clients.interface";

export class CreateClients implements ICreateClients {
    @IsNotEmpty()
    @IsNumber()
    partner_id: number;
    @IsNotEmpty()
    @IsNumberString()
    client_code: string;
    @IsNotEmpty()
    @IsString()
    client_address: string;
    @IsNotEmpty()
    @IsString()
    rif: string;
    @IsOptional()
    @IsNotEmpty()
    @IsNumber()
    nit?: number;
    @IsNotEmpty()
    @IsString()
    bussiness_name: string;
    @IsNotEmpty()
    @IsNumber()
    country_id: number;
    @IsNotEmpty()
    @IsString()
    tax_phone: string;
    @IsOptional()
    @IsNotEmpty()
    @IsString()
    website?: string;
    @IsOptional()
    @IsNotEmpty()
    @IsString()
    tax_mail: string;
    @IsNotEmpty()
    @IsNumber()
    sector_id: number;
    @IsNotEmpty()
    @IsNumber()
    service_id: number;
    @IsNotEmpty()
    @IsNumber()
    status_id: number;
}

export class UpdateClients extends PartialType(OmitType(CreateClients, ['client_code'])) { }