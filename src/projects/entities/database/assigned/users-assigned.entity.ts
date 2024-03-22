import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ProjectsDepartmentsAssigned } from "./departments-assigned.entity";
import { Users } from "../../../../users/entities/database/users.entity";
import { ControlStatus } from "../../../../config/entities/status.entity";

@Entity()
export class ProjectsUsersAssigned {
    @PrimaryGeneratedColumn()
    user_assigned_id: number
    @Column({ type: 'int' })
    assigned_hours: number
    //Department Asigned FK
    @ManyToOne(() => ProjectsDepartmentsAssigned)
    @JoinColumn({ referencedColumnName: "department_assigned_id", name: "department_assigned_id" })
    department_assigned: ProjectsDepartmentsAssigned
    //User FK
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: "user_id", name: "user_id" })
    user: Users
    //Status FK
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: "status_id", name: "status_id" })
    status: ControlStatus
}