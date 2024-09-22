import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: 'Almacena la informacion del formulario' })
export class EvaluationsDetailsUser {
    @PrimaryGeneratedColumn({ comment: 'Identificador unico de los detalles' })
    evaluation_detail_id: number
    @Column({ type: 'longtext', comment: 'Respuestas de puntaje' })
    detail_section_1: string
    @Column({ type: 'longtext', comment: 'Respuestas de aspecto general' })
    detail_section_2: string
    @Column({ type: 'longtext', comment: 'Comentarios del evaluador' })
    detail_section_3: string
}