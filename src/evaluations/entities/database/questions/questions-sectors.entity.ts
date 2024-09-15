import { UsersHierarchyDepartments } from "../../../../users/entities/database/hierarchies/departments-hierarchy.entity";
import { Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { EvaluationsQuestions } from "./evaluations-questions.entity";
import { EvaluationsSectors } from "./evaluations-sectors.entity";

@Entity({ comment: 'Tabla que sincroniza las preguntas, con los sectores y el departamento' })
export class EvaluationsSectorsQuestions {
    @PrimaryGeneratedColumn({ comment: 'Identificador unico de la relacion' })
    sector_question_id: number
    //Deparment FK
    @ManyToOne(() => UsersHierarchyDepartments)
    @JoinColumn({ name: 'department_id', referencedColumnName: 'department_id', foreignKeyConstraintName: 'FK_department_questionsec_id' })
    hierarchy_departments: UsersHierarchyDepartments
    //Questions
    @ManyToOne(() => EvaluationsQuestions)
    @JoinColumn({ name: 'question_id', referencedColumnName: 'question_id', foreignKeyConstraintName: 'FK_question_rel_id' })
    questions: UsersHierarchyDepartments
    //Sectors
    @ManyToOne(() => EvaluationsSectors)
    @JoinColumn({ name: 'evaluation_sector_id', referencedColumnName: 'evaluation_sector_id', foreignKeyConstraintName: 'FK_sectors_relation_id' })
    sectors_evaluatioons: EvaluationsSectors
}