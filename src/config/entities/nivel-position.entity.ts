import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ControlNivelsPosition {
    @PrimaryGeneratedColumn()
    nivel_id: number
    @Column({ type: 'text' })
    nivel_description: string
    @Column({ type: 'decimal', precision: 25, scale: 2 })
    nivel_percen: number
}