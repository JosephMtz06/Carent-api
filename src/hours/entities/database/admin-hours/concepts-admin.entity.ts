import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que se encarga de almacenar los tipos de conceptos administrativos" })
export class LoadAdminConcept {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del concepto" })
    admin_hour_concept_id: number
    @Column({ type: 'varchar', length: 250, comment: "Descripcion del concepto" })
    admin_hour_concept_description: string
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: 'status_id', foreignKeyConstraintName: "FK_status_conad_id" })
    status: ControlStatus
}