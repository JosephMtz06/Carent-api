import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export default class Config {
    @PrimaryGeneratedColumn()
    config_id: number;
    @Column({ type: 'text', unique: true })
    config_description: string;
    @Column({ type: 'blob' })
    config_value: Buffer;
}