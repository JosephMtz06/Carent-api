import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ProjectsDepartmentsAssigned } from "./departments-assigned.entity";
import { Users } from "../../../../users/entities/database/users.entity";
import { ControlStatus } from "../../../../config/entities/status.entity";

@Entity({ comment: "Tabla que almacena los usuarios asignados al proyecto" })
export class ProjectsUsersAssigned {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del usuario asignado" })
    user_assigned_id: number
    @Column({ type: 'int', comment: "Horas asignadas" })
    assigned_hours: number
    //Department Asigned FK
    @ManyToOne(() => ProjectsDepartmentsAssigned)
    @JoinColumn({ referencedColumnName: "department_assigned_id", name: "department_assigned_id", foreignKeyConstraintName: "FK_deparasig_userasig_id" })
    department_assigned: ProjectsDepartmentsAssigned
    //User FK
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: "user_id", name: "user_id", foreignKeyConstraintName: "FK_user_userasig_id" })
    user: Users
    //Status FK
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: "status_id", name: "status_id", foreignKeyConstraintName: "FK_status_userasig_id" })
    status: ControlStatus
}