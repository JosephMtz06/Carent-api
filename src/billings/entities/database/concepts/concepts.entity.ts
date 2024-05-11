import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que almacena los tipos de conceptos  de factura" })
export class BillingsConceptsType {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del tipo de concepto" })
    bill_concept_type_id: number
    @Column({ type: 'varchar', length: 30, comment: "Descripcion del tipo de concepto" })
    bill_concept_type_description: string
}

@Entity({ comment: "Tabla que almacena los conceptos de factura" })
export class BillingsConcepts {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del concepto" })
    bill_concept_id: number
    @Column({ type: 'varchar', length: 30, comment: "Descripcion del concepto" })
    bill_concept_description: string
    //FK Type Concept
    @ManyToOne(() => BillingsConceptsType)
    @JoinColumn({ referencedColumnName: 'bill_concept_type_id', name: "bill_concept_type_id", foreignKeyConstraintName: "FK_type_conceptbill_id" })
    bill_concept_type: BillingsConceptsType
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: "status_id", foreignKeyConstraintName: "FK_status_concepbill_id" })
    status: ControlStatus
}