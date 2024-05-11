import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que contiene los tipos de moneda" })
export class ProjectsCurrencies {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del tipo de moneda" })
    currency_id: number
    @Column({ type: 'varchar', length: 25, comment: "Nombre de la moneda" })
    currency_name: string
    @Column({ type: 'text', comment: "Simbolo de la moneda" })
    currency_symbol: string
    @Column({ type: 'int', comment: "Orden de la moneda. Se utiliza para facilitar el orden" })
    currency_order: number
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: "status_id", name: "status_id", foreignKeyConstraintName: "FK_status_currencies_id" })
    status: ControlStatus
}