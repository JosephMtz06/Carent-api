import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que almacena los tipos de iva" })
export class BillingsIva {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del iva" })
    iva_id: number
    @Column({ type: 'varchar', length: 15, comment: "Descripcion del tipo de IVA" })
    iva_description: string
    @Column({ type: 'decimal', precision: 25, scale: 2, comment: "Valor en porcentaje" })
    iva_value: number
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: 'status_id', foreignKeyConstraintName: "FK_status_iva_id" })
    status: ControlStatus
}