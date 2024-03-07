import { UsersHierarchyDepartments } from "../../users/entities/database/hierarchies/departments-hierarchy.entity";
import { UsersHierarchyPositions } from "../../users/entities/database/hierarchies/position-hierarchy.entity";
import { Users } from "../../users/entities/database/users.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ControlStatus {
    @PrimaryGeneratedColumn()
    status_id: number
    @Column({ type: 'text' })
    status_description: string
    //Users relation
    @OneToMany(() => Users, (user) => user.status)
    users: Users[]
    //Users Position relation
    @OneToMany(() => UsersHierarchyPositions, (position) => position.status)
    hierarchy_positions: UsersHierarchyPositions[]
    //Users Department relation
    @OneToMany(() => UsersHierarchyDepartments, (department) => department.status)
    hierarchy_departments: UsersHierarchyDepartments[]
}