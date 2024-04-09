import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { LogsActions } from "./actions/actions.entity";
import { Users } from "../../../users/entities/database/users.entity";

@Entity()
export class Logs {
    @PrimaryGeneratedColumn()
    log_id: number
    @Column({ type: 'text' })
    log_description: string
    @Column({ type: 'varchar', length: 39 })
    user_ip: string
    @Column({ type: 'text' })
    affected_table: string
    @Column({ type: 'text', nullable: true })
    old_value?: string
    @Column({ type: 'text' })
    new_value: string
    @Column({ type: 'date', default: () => 'CURRENT_DATE' })
    register_date?: Date
    //FK Action
    @ManyToOne(() => LogsActions)
    @JoinColumn({ referencedColumnName: 'action_id', name: 'action_id' })
    log_action: LogsActions
    //FK User
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'user_id' })
    users: Users
}