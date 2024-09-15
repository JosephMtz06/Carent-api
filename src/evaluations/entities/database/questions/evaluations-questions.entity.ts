import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: 'Encarga de almacenar las preguntas de los formularios' })
export class EvaluationsQuestions {
    @PrimaryGeneratedColumn({ comment: 'Identificador unico de la pregunta' })
    question_id: string
    @Column({ type: 'text', comment: 'Descripcion de la pregunta' })
    question_description: string
}