import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: 'Encarga de almacenar los sectores de los formularios' })
export class EvaluationsSectors {
    @PrimaryGeneratedColumn({ comment: 'Identificador unico del sector' })
    evaluation_sector_id: number
    @Column({ type: 'text', comment: 'Sector de evaluacion description' })
    evaluation_sector_description: string
}