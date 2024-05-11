import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que almacena los tipos de estados de control" })
export class ControlStatus {
    @PrimaryGeneratedColumn({ comment: "Identificador de control" })
    status_id: number
    @Column({ type: 'text', comment: "Descripcion del estado" })
    status_description: string
}