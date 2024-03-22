import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Projects } from "../projects.entity";
import { UsersHierarchyDepartments } from "../../../../users/entities/database/hierarchies/departments-hierarchy.entity";
import { Users } from "../../../../users/entities/database/users.entity";

@Entity()
export class ProjectsDepartmentsAssigned {
    @PrimaryGeneratedColumn()
    department_assigned_id: number
    @Column({ type: 'int' })
    hours_assigned: number
    //FK Department
    @ManyToOne(() => UsersHierarchyDepartments)
    @JoinColumn({ referencedColumnName: "department_id", name: "department_id" })
    department: UsersHierarchyDepartments
    //FK Project
    @ManyToOne(() => Projects)
    @JoinColumn({ referencedColumnName: 'project_id', name: "project_id" })
    project: Projects
    //Manage ID
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: "user_id", name: "manager_id" })
    user: Users
}