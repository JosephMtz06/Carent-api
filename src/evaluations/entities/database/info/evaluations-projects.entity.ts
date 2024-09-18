import { Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Evaluations } from "../evaluations.entity";
import { Projects } from "../../../../projects/entities/database/projects.entity";

@Entity({ comment: 'Tabla que almacena las evaluaciones por proyecto' })
export class EvaluationsProjects {
    @PrimaryGeneratedColumn({ comment: 'Identificador unico de la relacion' })
    evaluation_project_id: number
    //Evaluations FK
    @ManyToOne(() => Evaluations)
    @JoinColumn({ referencedColumnName: "evaluation_id", name: "evaluation_id", foreignKeyConstraintName: "FK_evalproj_evaluation_id" })
    evaluations: Evaluations
    //Projects FK
    @ManyToOne(() => Projects)
    @JoinColumn({ referencedColumnName: "project_id", name: "project_id", foreignKeyConstraintName: "FK_evalproj_project_id" })
    projects: Projects
}