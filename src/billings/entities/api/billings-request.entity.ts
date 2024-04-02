import { PartialType } from "@nestjs/swagger";
import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { ICreateBillings } from "src/interfaces/billings.interface";

export class CreateBillings implements ICreateBillings {
    @IsNotEmpty()
    @IsString()
    billing_description: string;
    @IsNotEmpty()
    @IsString()
    billing_number: string;
    @IsNotEmpty()
    @IsNumber()
    billing_value: number;
    @IsOptional()
    @IsNotEmpty()
    @IsString()
    control_number?: string;
    @IsOptional()
    @IsNotEmpty()
    @IsString()
    billings_observations?: string;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    billing_date?: string;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    payment_date?: string;
    @IsOptional()
    @IsNotEmpty()
    @IsNumber()
    billing_cancel_id?: number;
    @IsNotEmpty()
    @IsNumber()
    project_id: number;
    @IsNotEmpty()
    @IsNumber()
    bill_concept_id: number;
    @IsOptional()
    @IsNotEmpty()
    @IsNumber()
    iva_id?: number;
    @IsOptional()
    @IsNotEmpty()
    @IsNumber()
    islr_id?: number;
    @IsOptional()
    @IsNotEmpty()
    @IsNumber()
    retention_id?: number;
    @IsNotEmpty()
    @IsNumber()
    biller_id: number;
    @IsNotEmpty()
    @IsNumber()
    status_id: number;
}

export class UpdateBillings extends PartialType(CreateBillings) { }