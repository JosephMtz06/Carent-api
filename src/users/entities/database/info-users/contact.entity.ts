import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que almacena la información de contacto de un usuario" })
export class UsersContact {
    @PrimaryGeneratedColumn({ comment: "Identificador unico usado para referenciar la tabla de usuarios" })
    contact_id: number
    //Users Relations
    @Column({ type: 'varchar', length: 255, comment: "Correo principal" })
    primary_mail: string;
    @Column({ type: 'varchar', length: 255, nullable: true, default: '', comment: "Correo secundario" })
    secondary_mail?: string;
    @Column({ type: 'varchar', length: 30, comment: "Telefono principal" })
    primary_phone: string;
    @Column({ type: 'varchar', length: 30, nullable: true, default: '', comment: "Telefono secundario" })
    secondary_phone?: string;
}