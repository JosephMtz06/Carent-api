import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Projects } from "../projects.entity";
import { ControlStatus } from "../../../../config/entities/status.entity";

@Entity({ comment: "Tabla que registra los montos adicionales de un proyecto" })
export class ProjectsAdditionalValues {
    @PrimaryGeneratedColumn({ comment: "Identificador unico de los montos adicionales" })
    pa_value_id: number
    @Column({ type: 'decimal', precision: 25, scale: 2, comment: "Monto adicional" })
    additional_project_value: number
    @Column({ type: 'date', default: () => 'CURRENT_DATE', comment: "Fecha de registro del monto adicional" })
    register_date?: Date
    //FK Projects
    @ManyToOne(() => Projects)
    @JoinColumn({ referencedColumnName: 'project_id', name: 'project_id', foreignKeyConstraintName: "FK_project_addvalue_id" })
    project: Projects
    //FK Users
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: 'status_id', foreignKeyConstraintName: "FK_status_addvalue_id" })
    status: ControlStatus
}