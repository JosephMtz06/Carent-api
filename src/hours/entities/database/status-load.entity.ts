import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class LoadStatus {
    @PrimaryGeneratedColumn()
    status_load_id: number
    @Column({ type: 'text' })
    status_load_description: string
}