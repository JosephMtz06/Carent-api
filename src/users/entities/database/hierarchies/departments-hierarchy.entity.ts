import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";
import { Users } from "../users.entity";

@Entity()
export class UsersHierarchyDepartments {
    @PrimaryGeneratedColumn()
    department_id: number;
    @Column({ type: 'text' })
    department_name: string
    @Column({ type: 'int' })
    department_order: number
    //FK Status
    @ManyToOne(() => ControlStatus, (status) => status.hierarchy_departments)
    @JoinColumn({ name: 'status_id' })
    status: ControlStatus
    //Users Relation
    @OneToMany(() => Users, (user) => user.hierarchy_departments)
    users: Users[]
}