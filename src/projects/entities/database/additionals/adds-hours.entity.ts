import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ProjectsDepartmentsAssigned } from "../assigned/departments-assigned.entity";
import { ControlStatus } from "../../../../config/entities/status.entity";

@Entity()
export class ProjectsAdditionalHours {
    @PrimaryGeneratedColumn()
    pa_hours_id: number
    @Column({ type: 'int' })
    additional_hour: number
    @Column({ type: 'date', default: () => 'CURRENT_DATE' })
    register_date?: Date
    //FK Department Assigned
    @ManyToOne(() => ProjectsDepartmentsAssigned)
    @JoinColumn({ referencedColumnName: "department_assigned_id", name: "department_assigned_id" })
    department_assigned: ProjectsDepartmentsAssigned
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: "status_id", name: "status_id" })
    status: ControlStatus
}