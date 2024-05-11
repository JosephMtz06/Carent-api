import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que almacena la informacion de las retenciones de IVA" })
export class BillingsRetentionIva {
    @PrimaryGeneratedColumn({ comment: "Identificador unico de la retencion" })
    retention_id: number
    @Column({ type: 'varchar', length: 15, comment: "Descripcion de la retencion" })
    retention_description: string
    @Column({ type: 'decimal', precision: 25, scale: 2, comment: "Valor en porcentaje de la retencion" })
    retention_value: number
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: 'status_id', foreignKeyConstraintName: "FK_status_ivaret_id" })
    status: ControlStatus
}