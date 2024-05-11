import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Projects } from "../projects.entity";

@Entity({ comment: "Tabla que almacena la informacion del cierre de proyecto" })
export class ProjectsClosure {
    @PrimaryGeneratedColumn({ comment: "Identificador unico para el cierre. Asociado el proyecto" })
    closure_id: number
    @Column({ type: 'text', comment: "Comentarios finales para el cierre" })
    closure_comments: string
    //FK Projects
    @ManyToOne(() => Projects)
    @JoinColumn({ referencedColumnName: "project_id", name: "project_id", foreignKeyConstraintName: "FK_project_closure_id" })
    project: Projects
}