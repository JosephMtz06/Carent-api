import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Projects } from "../projects.entity";
import { UsersHierarchyDepartments } from "../../../../users/entities/database/hierarchies/departments-hierarchy.entity";
import { Users } from "../../../../users/entities/database/users.entity";

@Entity({ comment: "Tabla que almacena los departamentos asignados a un proyecto" })
export class ProjectsDepartmentsAssigned {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del departamento asignado" })
    department_assigned_id: number
    @Column({ type: 'int', comment: "Horas asignadas" })
    hours_assigned: number
    //FK Department
    @ManyToOne(() => UsersHierarchyDepartments)
    @JoinColumn({ referencedColumnName: "department_id", name: "department_id", foreignKeyConstraintName: "FK_departments_assigned_id" })
    department: UsersHierarchyDepartments
    //FK Project
    @ManyToOne(() => Projects)
    @JoinColumn({ referencedColumnName: 'project_id', name: "project_id", foreignKeyConstraintName: "FK_project_departasig_id" })
    project: Projects
    //Manage ID
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: "user_id", name: "manager_id", foreignKeyConstraintName: "FK_manager_department_id" })
    user: Users
}