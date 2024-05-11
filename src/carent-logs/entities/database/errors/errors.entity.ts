import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que almacena los registros de errores" })
export class LogsErrors {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del error" })
    error_id: number
    @Column({ type: 'varchar', length: 50, comment: "Tabla u objeto afectado" })
    affected_object: string
    @Column({ type: 'longtext', comment: "Mensaje de error (Puede ser un JSON)" })
    error_message: string
    @Column({ type: 'date', default: () => 'CURRENT_DATE', comment: "Fecha que se registró el error" })
    error_date: Date
}