import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que almacena la informacion del encrypt" })
export class ControlEncrypts {
    @PrimaryGeneratedColumn({ comment: "Identificador del encript" })
    encrypt_id: number;
    @Index({ unique: false })
    @Column({ type: 'blob', comment: "Llave del encrypt" })
    encrypt_key: Buffer;
    @Index({ unique: false })
    @Column({ type: 'blob', comment: "Vector del encrypt" })
    encrypt_iv: Buffer
}