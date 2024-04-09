import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class LogsErrors {
    @PrimaryGeneratedColumn()
    error_id: number
    @Column({ type: 'varchar', length: 50 })
    affected_object: string
    @Column({ type: 'longtext' })
    error_message: string
    @Column({ type: 'date', default: () => 'CURRENT_DATE' })
    error_date: Date
}