import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que almacena los tipos de impuesto sobre la renta" })
export class BillingsIslr {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del impuesto" })
    islr_id: number
    @Column({ type: 'varchar', length: 15, comment: "Descripcion del tipo de impuesto" })
    islr_description: string
    @Column({ type: 'decimal', precision: 25, scale: 2, comment: "Valor en porcentaje del impuesto" })
    islr_value: number
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: 'status_id', foreignKeyConstraintName: "FK_status_islr_id" })
    status: ControlStatus
}