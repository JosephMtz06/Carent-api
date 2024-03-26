import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class BillingsRetentionIva {
    @PrimaryGeneratedColumn()
    retention_id: number
    @Column({ type: 'varchar', length: 15 })
    retention_description: string
    @Column({ type: 'decimal', precision: 25, scale: 2 })
    retention_value: number
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: 'status_id' })
    status: ControlStatus
}