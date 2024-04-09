import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class LogsActions {
    @PrimaryGeneratedColumn()
    action_id: number
    @Column({ type: 'text' })
    action_description: string
}