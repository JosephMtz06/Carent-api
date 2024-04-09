import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ControlStatus } from "./status.entity";

@Entity()
export class ControlReportsType {
    @PrimaryGeneratedColumn()
    report_id: number
    @Column({ type: 'text' })
    report_description: string
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: 'status_id' })
    status: ControlStatus
}