import { PartialType } from "@nestjs/swagger";
import { IsDateString, IsNotEmpty, IsNumber, IsString, isString } from "class-validator";
import { ICreateEvaluationsPeriod } from "src/interfaces/evaluations.interface";

export class CreateEvaluationsPeriods implements ICreateEvaluationsPeriod {
    @IsNotEmpty()
    @IsString()
    evaluation_period_name: string;
    @IsNotEmpty()
    @IsDateString()
    evaluation_period_date_start: string;
    @IsNotEmpty()
    @IsDateString()
    evaluation_period_date_end: string;
    @IsNotEmpty()
    @IsNumber()
    status_id: number;
}

export class UpdateEvaluationsPeriods extends PartialType(CreateEvaluationsPeriods) { }