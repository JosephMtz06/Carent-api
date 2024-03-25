import { PartialType } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber } from "class-validator";
import { ICreateProjectAssigned, ICreateProjectDepartment } from "src/interfaces/projects.interface";

export class CreateProjectDepartment implements ICreateProjectDepartment {
    @IsNotEmpty()
    @IsNumber()
    hours_assigned: number;
    @IsNotEmpty()
    @IsNumber()
    department_id: number;
    @IsNotEmpty()
    @IsNumber()
    project_id: number;
    @IsNotEmpty()
    @IsNumber()
    manager_id: number;
}

export class CreateProjectAssigned implements ICreateProjectAssigned {
    @IsNotEmpty()
    @IsNumber()
    assigned_hours: number;
    @IsNotEmpty()
    @IsNumber()
    department_assigned_id: number;
    @IsNotEmpty()
    @IsNumber()
    user_id: number;
    @IsNotEmpty()
    @IsNumber()
    status_id: number;
}

export class UpdateProjectDepartment extends PartialType(CreateProjectDepartment) { }

export class UpdateProjectAssigned extends PartialType(CreateProjectAssigned) { }