import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Gestiona los periodos de las evaluaciones" })
export class EvaluationsPeriods {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del periodo" })
    evaluation_period_id: number
    @Column({ type: 'text', comment: 'Nombre del período' })
    evaluation_period_name: string
    @Column({ type: 'date', comment: "Fecha inicio" })
    evaluation_period_date_start: Date
    @Column({ type: 'date', comment: "Fecha final del periodo" })
    evaluation_period_date_end: Date
    //Status FK
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: "status_id", name: "status_id", foreignKeyConstraintName: "FK_status_evaluations_period_id" })
    status: ControlStatus
}