import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que almacena los tipos de acciones" })
export class LogsActions {
    @PrimaryGeneratedColumn({ comment: "Identificador unico de la accion" })
    action_id: number
    @Column({ type: 'text', comment: "Tipo de accion" })
    action_description: string
}