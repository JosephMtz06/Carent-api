import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export default class ControlEncrypts {
    @PrimaryGeneratedColumn()
    encrypt_id: number;
    @Column({ type: 'varchar' })
    encrypt_key: string;
    @Column({ type: 'varchar' })
    encrypt_iv: string
}