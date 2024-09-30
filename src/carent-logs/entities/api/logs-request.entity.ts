import { IsDateString, IsIP, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { ICreateLog } from "src/interfaces/logs.interface";

export class CreateLog implements ICreateLog {
    @IsNotEmpty()
    @IsString()
    log_description: string;
    @IsNotEmpty()
    @IsIP()
    user_ip: string;
    @IsNotEmpty()
    @IsNumber()
    user_id: number;
    @IsNotEmpty()
    @IsString()
    affected_table: string;
    @IsOptional()
    @IsNotEmpty()
    @IsString()
    old_value?: string;
    @IsNotEmpty()
    @IsString()
    new_value: string;
    @IsOptional()
    @IsNotEmpty()
    @IsDateString()
    register_date?: string;
    @IsNotEmpty()
    @IsNumber()
    action_id: number;
}