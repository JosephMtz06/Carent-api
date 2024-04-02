import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class BillingsConceptsType {
    @PrimaryGeneratedColumn()
    bill_concept_type_id: number
    @Column({ type: 'varchar', length: 30 })
    bill_concept_type_description: string
}

@Entity()
export class BillingsConcepts {
    @PrimaryGeneratedColumn()
    bill_concept_id: number
    @Column({ type: 'varchar', length: 30 })
    bill_concept_description: string
    //FK Type Concept
    @ManyToOne(() => BillingsConceptsType)
    @JoinColumn({ referencedColumnName: 'bill_concept_type_id', name: "bill_concept_type_id" })
    bill_concept_type: BillingsConceptsType
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: "status_id" })
    status: ControlStatus
}