import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Evaluations } from "../evaluations.entity";
import { UsersHierarchyPositions } from "../../../../users/entities/database/hierarchies/position-hierarchy.entity";
import { Users } from "../../../../users/entities/database/users.entity";

@Entity({ comment: 'Registra las promociones de usuarios' })
export class EvaluationsPromotions {
    @PrimaryGeneratedColumn({ comment: 'Identificador unico de la promocion' })
    evaluation_promotion_id: number
    @Column({ type: 'date', default: () => 'CURRENT_DATE', comment: "Fecha propuesta" })
    promotion_date?: Date
    @Column({ type: 'longblob', comment: "Memorandun con la promocion" })
    memorandum: Buffer;
    //Evaluations FK
    @ManyToOne(() => Evaluations)
    @JoinColumn({ referencedColumnName: "evaluation_id", name: "evaluation_id", foreignKeyConstraintName: "FK_evaluation_promotion" })
    evaluations: Evaluations
    //Position Propouse FK
    @ManyToOne(() => UsersHierarchyPositions)
    @JoinColumn({ referencedColumnName: "position_id", name: "position_propouse", foreignKeyConstraintName: "FK_positions_promotion" })
    position_propouse: UsersHierarchyPositions
    //Position Approved FK
    @ManyToOne(() => UsersHierarchyPositions)
    @JoinColumn({ referencedColumnName: "position_id", name: "position_approved", foreignKeyConstraintName: "FK_positions_promotion_approved" })
    position_approved: UsersHierarchyPositions
    //Evaluado
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'promotion_user_id', foreignKeyConstraintName: "FK_promotion_user_id" })
    user_evaluated: Users
    //Aprobado por
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'approved_by', foreignKeyConstraintName: "FK_promotion_approved_user_id" })
    user_approved: Users
}