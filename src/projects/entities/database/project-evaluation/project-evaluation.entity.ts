import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Projects } from "../projects.entity";

@Entity({ comment: "Tabla terciaria para definir el periodo de evaluacion de un proyecto cerrado" })
export class ProjectsIntervalEvaluations {
    @PrimaryGeneratedColumn({ comment: "Identificador unico de la tabla de comparacion" })
    project_inter_id: number
    @Column({ type: 'date', nullable: true, comment: "Fecha maximo de evaluacion" })
    interval_date?: Date
    @ManyToOne(() => Projects)
    @JoinColumn({ referencedColumnName: "project_id", name: "project_id", foreignKeyConstraintName: "FK_project_interval_eval" })
    projects: Projects
}