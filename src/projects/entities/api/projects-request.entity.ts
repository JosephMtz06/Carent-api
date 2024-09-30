import { PartialType } from "@nestjs/swagger";
import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { ICreateProjects } from "src/interfaces/projects.interface";

export class CreateProject implements ICreateProjects {
    @IsNotEmpty()
    @IsString()
    project_description: string;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    hiring_date?: string;
    @IsNotEmpty()
    @IsNumber()
    project_value: number;
    @IsNotEmpty()
    @IsNumber()
    project_quotas: number;
    @IsNotEmpty()
    @IsNumber()
    average_rate: number;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    closure_date?: string;
    @IsNotEmpty()
    @IsNumber()
    client_id: number;
    @IsNotEmpty()
    @IsNumber()
    partner_id: number;
    @IsNotEmpty()
    @IsNumber()
    quality_partner_id: number;
    @IsNotEmpty()
    @IsNumber()
    manager_id: number;
    @IsNotEmpty()
    @IsNumber()
    currency_id: number;
    @IsNotEmpty()
    @IsNumber()
    company_id: number;
    @IsNotEmpty()
    @IsNumber()
    status_id: number;
}

export class UpdateProject extends PartialType(CreateProject) { }