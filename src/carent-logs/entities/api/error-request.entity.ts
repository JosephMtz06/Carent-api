import { IsDateString, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { ICreateErrorLog } from "src/interfaces/logs.interface";

export class CreateErrorLog implements ICreateErrorLog {
    @IsNotEmpty()
    @IsString()
    affected_object: string;
    @IsNotEmpty()
    @IsString()
    error_message: string;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    error_date?: string;

}