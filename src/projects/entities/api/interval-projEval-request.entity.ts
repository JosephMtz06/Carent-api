import { PartialType } from "@nestjs/swagger";
import { IsDateString, IsNotEmpty, IsNumber, IsOptional } from "class-validator";
import { IProjectsEvalInterval } from "src/interfaces/projects.interface";

export class CreateIntervalEvalProject implements IProjectsEvalInterval {
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    interval_date?: string;
    @IsNotEmpty()
    @IsNumber()
    project_id: number;
}


export class UpdateIntervalEvalProject extends PartialType(CreateIntervalEvalProject) { }