import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que contiene la informacion de todos los departamentos" })
export class UsersHierarchyDepartments {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del departamento" })
    department_id: number;
    @Column({ type: 'text', comment: "Nombre del departamento" })
    department_name: string
    @Column({ type: 'int', comment: "Orden del departamento, se usa para facilitar el ordenamiento" })
    department_order: number
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ name: 'status_id', foreignKeyConstraintName: "FK_status_department_id" })
    status: ControlStatus
}