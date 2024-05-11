import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que contiene el tipo del empresa" })
export class ProjectsCompanies {
    @PrimaryGeneratedColumn({ comment: "Identificador unico de la empresa" })
    company_id: number
    @Column({ type: 'varchar', length: 30, comment: "Nombre de la empresa" })
    company_name: string
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: "status_id", name: "status_id", foreignKeyConstraintName: "FK_status_company_id" })
    status: ControlStatus
}