import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: 'Almacena la informacion del formulario' })
export class EvaluationsDetailsUser {
    @PrimaryGeneratedColumn({ comment: 'Identificador unico de los detalles' })
    evaluation_detail_id: number
    @Column({ type: 'longtext', comment: 'Respuestas de habilidad analitica' })
    detail_section_1: string
    @Column({ type: 'longtext', comment: 'Respuestas de conocimiento' })
    detail_section_2: string
    @Column({ type: 'longtext', comment: 'Respuestas de responsabilidad' })
    detail_section_3: string
    @Column({ type: 'longtext', comment: 'Respuestas de personalidad' })
    detail_section_4: string
    @Column({ type: 'longtext', comment: 'Aspectos Generales' })
    detail_section_5: string
    @Column({ type: 'longtext', comment: 'Comentarios del evaluador' })
    detail_section_6: string
}