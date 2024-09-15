import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { EvaluationsDetailsUser } from "./info/detail-user.entity";
import { Users } from "../../../users/entities/database/users.entity";

@Entity({ comment: 'Tabla principal de las evaluaciones' })
export class Evaluations {
    @PrimaryGeneratedColumn({ comment: 'Identificador inicial de la evaluacion' })
    evaluation_id: number
    @Column({ type: 'date', default: () => 'CURRENT_DATE', comment: "Fecha donde se evaluo al usuario" })
    evaluation_date?: Date
    @Column({ type: 'date', default: () => 'CURRENT_DATE', comment: "Fecha donde se auto-evaluo al usuario" })
    evaluation_au_date?: Date
    //Evaluacion Details FK
    @ManyToOne(() => EvaluationsDetailsUser)
    @JoinColumn({ referencedColumnName: "evaluation_detail_id", name: "evaluation_detail_id", foreignKeyConstraintName: "FK_details_evaluations" })
    details: EvaluationsDetailsUser
    //Evaluado
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'user_evaluated_id', foreignKeyConstraintName: "FK_evaluated_user_id" })
    user_evaluated: Users
    //Evaluador
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'user_evaluator_id', foreignKeyConstraintName: "FK_evaluator_user_id" })
    user_evaluator: Users
}