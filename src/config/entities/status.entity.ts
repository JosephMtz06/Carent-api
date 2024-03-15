import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ControlStatus {
    @PrimaryGeneratedColumn()
    status_id: number
    @Column({ type: 'text' })
    status_description: string
}