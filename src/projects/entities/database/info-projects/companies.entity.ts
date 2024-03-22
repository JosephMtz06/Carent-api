import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ProjectsCompanies {
    @PrimaryGeneratedColumn()
    company_id: number
    @Column({ type: 'varchar', length: 30 })
    company_name: string
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: "status_id", name: "status_id" })
    status: ControlStatus
}