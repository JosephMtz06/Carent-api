import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class UsersHierarchyDepartments {
    @PrimaryGeneratedColumn()
    department_id: number;
    @Column({ type: 'text' })
    department_name: string
    @Column({ type: 'int' })
    department_order: number
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ name: 'status_id' })
    status: ControlStatus
}