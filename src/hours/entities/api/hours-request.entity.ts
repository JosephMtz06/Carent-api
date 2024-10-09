import { PartialType } from "@nestjs/swagger";
import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { ICreateAdminHour, ICreateProjectHour, InfoHour } from "src/interfaces/hours.interface";

export class CreateHour implements InfoHour {
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    register_date?: string;
    @IsNotEmpty()
    @IsNumber()
    register_hour: number;
    @IsNotEmpty()
    @IsString()
    load_observation: string;
    @IsNotEmpty()
    @IsNumber()
    user_id: number;
    @IsNotEmpty()
    @IsNumber()
    status_load_id: number;
}

/**
 * Body para el findAll de las horas que define el intervalo inicial o final de la fecha
 */
export class DateIntervalReq {
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    start_date?: string
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    end_date?: string
}