import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Projects } from "../projects.entity";

@Entity()
export class ProjectsClosure {
    @PrimaryGeneratedColumn()
    closure_id: number
    @Column({ type: 'text' })
    closure_comments: string
    //FK Projects
    @ManyToOne(() => Projects)
    @JoinColumn({ referencedColumnName: "project_id", name: "project_id" })
    project: Projects
}