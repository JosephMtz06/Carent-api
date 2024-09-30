import { ICreateAdminHour } from "src/interfaces/hours.interface";
import { CreateHour } from "./hours-request.entity";
import { IsDateString, IsNotEmpty, IsNumber, IsOptional } from "class-validator";
import { PartialType } from "@nestjs/swagger";

export class CreateAdminHour extends CreateHour implements ICreateAdminHour {
    @IsNotEmpty()
    @IsNumber()
    admin_hour_concept_id: number;
    @IsOptional()
    @IsNotEmpty()
    @IsNumber()
    approved_user_id?: number;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    approved_date?: string;
}

export class UpdateAdminHour extends PartialType(CreateAdminHour) { }