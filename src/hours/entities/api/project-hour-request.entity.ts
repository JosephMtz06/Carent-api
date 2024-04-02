import { ICreateProjectHour } from "src/interfaces/hours.interface";
import { CreateHour } from "./hours-request.entity";
import { IsNotEmpty, IsNumber } from "class-validator";
import { PartialType } from "@nestjs/swagger";

export class CreateProjectHour extends CreateHour implements ICreateProjectHour {
    @IsNotEmpty()
    @IsNumber()
    user_assigned_id: number;
}

export class UpdateProjectHour extends PartialType(CreateProjectHour) { }