import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { LogsActions } from "./actions/actions.entity";
import { Users } from "../../../users/entities/database/users.entity";

@Entity({ comment: "Tabla que almacena los registros de consultas" })
export class Logs {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del registro" })
    log_id: number
    @Column({ type: 'text', comment: "Descripcion del registro" })
    log_description: string
    @Column({ type: 'varchar', length: 39, comment: "IP del que realizo la accion" })
    user_ip: string
    @Column({ type: 'text', comment: "Tabla afectada" })
    affected_table: string
    @Column({ type: 'text', nullable: true, comment: "Antiguo valor (si aplica)" })
    old_value?: string
    @Column({ type: 'text', comment: "Nuevo valor" })
    new_value: string
    @Column({ type: 'date', default: () => 'CURRENT_DATE', comment: "Fecha de registro" })
    register_date?: Date
    //FK Action
    @ManyToOne(() => LogsActions)
    @JoinColumn({ referencedColumnName: 'action_id', name: 'action_id', foreignKeyConstraintName: "FK_action_logs_id" })
    log_action: LogsActions
    //FK User
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'user_id', foreignKeyConstraintName: "FK_user_log_id" })
    users: Users
}