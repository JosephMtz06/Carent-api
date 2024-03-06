import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ControlEncrypts {
    @PrimaryGeneratedColumn()
    encrypt_id: number;
    @Column({ type: 'blob' })
    encrypt_key: Buffer;
    @Column({ type: 'blob' })
    encrypt_iv: Buffer
}