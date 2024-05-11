import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que almacena los tipos de documentos" })
export class UsersIdentityType {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del tipo de documento" })
    identity_type_id: number;
    @Column({ type: 'varchar', length: 5, comment: "Abreviacion del tipo de documento" })
    identity_abbreviation: string
    @Column({ type: 'varchar', length: 20, comment: "Descripcion del tipo de documento" })
    identity_description: string
}

@Entity({ comment: "Tabla que almacena los documentos de usuarios" })
export class UsersIdentity {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del documento de usuario" })
    identity_id: number
    //IdentityType Relations
    @ManyToOne(() => UsersIdentityType)
    @JoinColumn({ name: 'identity_type_id' })
    identity_type: UsersIdentityType
    @Column({ type: 'varchar', length: 255, comment: "Numero del documento" })
    identity_number: string
}