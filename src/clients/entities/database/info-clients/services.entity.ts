import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ClientsServices {
    @PrimaryGeneratedColumn()
    service_id: number
    @Column({ type: 'varchar', length: 255 })
    service_name: string
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: "status_id" })
    status: ControlStatus
}