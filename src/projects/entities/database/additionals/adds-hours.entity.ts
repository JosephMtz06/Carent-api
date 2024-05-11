import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ProjectsDepartmentsAssigned } from "../assigned/departments-assigned.entity";
import { ControlStatus } from "../../../../config/entities/status.entity";

@Entity({ comment: "Tabla que almacena las horas adicionales de un proyecto" })
export class ProjectsAdditionalHours {
    @PrimaryGeneratedColumn({ comment: "Identificador unico de las horas adicionales" })
    pa_hours_id: number
    @Column({ type: 'int', comment: "Hora adicional" })
    additional_hour: number
    @Column({ type: 'date', default: () => 'CURRENT_DATE', comment: "Fecha de registro de la hora adicional" })
    register_date?: Date
    //FK Department Assigned
    @ManyToOne(() => ProjectsDepartmentsAssigned)
    @JoinColumn({ referencedColumnName: "department_assigned_id", name: "department_assigned_id", foreignKeyConstraintName: "FK_assigneddepar_project_id" })
    department_assigned: ProjectsDepartmentsAssigned
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: "status_id", name: "status_id", foreignKeyConstraintName: "FK_status_additional_id" })
    status: ControlStatus
}