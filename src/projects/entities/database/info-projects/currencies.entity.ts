import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ProjectsCurrencies {
    @PrimaryGeneratedColumn()
    currency_id: number
    @Column({ type: 'varchar', length: 25 })
    currency_name: string
    @Column({ type: 'text' })
    currency_symbol: string
    @Column({ type: 'int' })
    currency_order: number
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: "status_id", name: "status_id" })
    status: ControlStatus
}