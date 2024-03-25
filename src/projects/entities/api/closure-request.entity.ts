import { PartialType } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString } from "class-validator";
import { IClosureProject } from "src/interfaces/projects.interface";

export class CreateClosureProject implements IClosureProject {
    @IsNotEmpty()
    @IsString()
    closure_comments: string;
    @IsNotEmpty()
    @IsNumber()
    project_id: number;
}

export class UpdateClosureProject extends PartialType(CreateClosureProject) { }