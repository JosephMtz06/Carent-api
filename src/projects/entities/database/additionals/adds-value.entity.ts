import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Projects } from "../projects.entity";
import { ControlStatus } from "../../../../config/entities/status.entity";

@Entity()
export class ProjectsAdditionalValues {
    @PrimaryGeneratedColumn()
    pa_value_id: number
    @Column({ type: 'decimal', precision: 25, scale: 2 })
    additional_project_value: number
    @Column({ type: 'date', default: () => 'CURRENT_DATE' })
    register_date?: Date
    //FK Projects
    @ManyToOne(() => Projects)
    @JoinColumn({ referencedColumnName: 'project_id', name: 'project_id' })
    project: Projects
    //FK Users
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: 'status_id' })
    status: ControlStatus
}