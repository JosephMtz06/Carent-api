import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que controla los tipos de estados de carga" })
export class LoadStatus {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del estado" })
    status_load_id: number
    @Column({ type: 'text', comment: "Descripcion del estado de carga" })
    status_load_description: string
}