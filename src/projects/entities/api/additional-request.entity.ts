import { PartialType } from "@nestjs/swagger";
import { IsDateString, IsNotEmpty, IsNumber, IsOptional } from "class-validator";
import { IAdditionalProjectHours, IAdditionalProjectValue } from "src/interfaces/projects.interface";

export class CreateAdditionalProjectValue implements IAdditionalProjectValue {
    @IsNotEmpty()
    @IsNumber()
    additional_project_value: number;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    register_date?: string;
    @IsNotEmpty()
    @IsNumber()
    project_id: number;
    @IsNotEmpty()
    @IsNumber()
    status_id: number;
}

export class CreateAdditionalProjectHours implements IAdditionalProjectHours {
    @IsNotEmpty()
    @IsNumber()
    additional_hour: number;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    register_date?: string;
    @IsNotEmpty()
    @IsNumber()
    department_assigned_id: number;
    @IsNotEmpty()
    @IsNumber()
    status_id: number;
}


export class UpdateAdditionalProjectValue extends PartialType(CreateAdditionalProjectValue) { }
export class UpdateAdditionalProjectHours extends PartialType(CreateAdditionalProjectHours) { }