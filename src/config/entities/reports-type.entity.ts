import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ControlStatus } from "./status.entity";

@Entity({ comment: "Tabla que almacena los tipos de reporte" })
export class ControlReportsType {
    @PrimaryGeneratedColumn({ comment: "Identificador unico de los tipos de reporte" })
    report_id: number
    @Column({ type: 'text', comment: "Descripcion del reporte" })
    report_description: string
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: 'status_id', foreignKeyConstraintName: "FK_status_reportst_id" })
    status: ControlStatus
}