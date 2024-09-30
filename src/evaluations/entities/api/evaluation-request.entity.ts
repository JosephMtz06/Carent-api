import { OmitType, PartialType } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsDateString, IsNotEmpty, IsNotEmptyObject, IsNumber, IsOptional, IsString, ValidateNested } from "class-validator";
import { ICreateEvaluations, ICreateEvaluationsDetails, ICreateEvaluationsProjects } from "src/interfaces/evaluations.interface";
import { CreateUser } from "src/users/entities/api/users-request.entity";

export class CreateEvaluationsDetails implements ICreateEvaluationsDetails {
    @IsNotEmpty()
    @IsString()
    detail_section_1: string;
    @IsNotEmpty()
    @IsString()
    detail_section_2: string;
    @IsOptional()
    @IsNotEmpty()
    @IsString()
    detail_section_3: string;
}

export class CreateEvaluations implements ICreateEvaluations {
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    evaluation_au_date?: string;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    evaluation_date: string;
    @IsNotEmpty()
    @IsNumber()
    evaluated_id: number;
    @IsOptional()
    @IsNotEmpty()
    @IsNumber()
    evaluator_id: number;
    @IsOptional()
    @IsNotEmpty()
    @IsNumber()
    project_id: number;
    @IsNotEmptyObject()
    @IsNotEmpty()
    @ValidateNested()
    @Type(() => CreateEvaluationsDetails)
    details: CreateEvaluationsDetails;
}

export class UpdateEvaluationsDetails extends PartialType(CreateEvaluationsDetails) { }
export class UpdateEvaluations extends PartialType(OmitType(CreateEvaluations, ['details'])) {
    @IsOptional()
    @IsNotEmptyObject()
    @IsNotEmpty()
    @ValidateNested()
    @Type(() => UpdateEvaluationsDetails)
    details: UpdateEvaluationsDetails;
}