import { PartialType } from "@nestjs/swagger";
import { IsDateString, IsNotEmpty, IsNumber, IsOptional } from "class-validator";
import { ICreateEvaluationsPromotions } from "src/interfaces/evaluations.interface";

export class CreateEvaluationsPromotions implements ICreateEvaluationsPromotions {
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    promotion_date?: string;
    @IsOptional()
    @IsNotEmpty()
    memorandum?: Buffer;
    @IsNotEmpty()
    @IsNumber()
    evaluation_id: number;
    @IsNotEmpty()
    @IsNumber()
    position_propouse_id: number;
    @IsOptional()
    @IsNotEmpty()
    @IsNumber()
    position_approved_id?: number;
    @IsNotEmpty()
    @IsNumber()
    user_evaluated_id: number;
    @IsOptional()
    @IsNotEmpty()
    @IsNumber()
    approved_by_id?: number;
}

export class UpdateEvaluationsPromotions extends PartialType(CreateEvaluationsPromotions) { }