import { Projects } from "src/projects/entities/database/projects.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { BillingsConcepts } from "./concepts/concepts.entity";
import { BillingsIva } from "./taxes/iva.entity";
import { BillingsIslr } from "./taxes/islr.entity";
import { BillingsRetentionIva } from "./taxes/iva-retention.entity";
import { Users } from "src/users/entities/database/users.entity";
import { ControlStatus } from "src/config/entities/status.entity";

@Entity()
export class Billings {
    @PrimaryGeneratedColumn()
    billing_id: number
    @Column({ type: 'text' })
    billing_description: string
    @Column({ type: 'varchar', length: 20 })
    billing_number: string
    @Column({ type: 'decimal', precision: 25, scale: 2 })
    billing_value: number
    @Column({ type: 'varchar', length: 20, nullable: true })
    control_number?: string
    @Column({ type: 'text', nullable: true })
    billing_observations?: string
    @Column({ type: 'date', default: () => 'CURRENT_DATE' })
    billing_date?: Date
    @Column({ type: 'date', nullable: true })
    payment_date?: Date
    //Auto Reference
    @Column({ nullable: true })
    @ManyToOne(() => Billings)
    @JoinColumn({ referencedColumnName: 'billing_id', name: 'billing_cancel_id' })
    billing_cancel?: Billings
    //Projects FK
    @ManyToOne(() => Projects)
    @JoinColumn({ referencedColumnName: 'project_id', name: 'project_id' })
    projects: Projects
    //Billing Concept FK
    @ManyToOne(() => BillingsConcepts)
    @JoinColumn({ referencedColumnName: 'bill_concept_id', name: 'bill_concept_id' })
    billing_concept: BillingsConcepts
    //IVA FK
    @Column({ nullable: true })
    @ManyToOne(() => BillingsIva)
    @JoinColumn({ referencedColumnName: 'iva_id', name: 'iva_id' })
    billing_iva?: BillingsIva
    //ISLR FK
    @Column({ nullable: true })
    @ManyToOne(() => BillingsIslr)
    @JoinColumn({ referencedColumnName: 'islr_id', name: 'islr_id' })
    billing_islr?: BillingsIslr
    //Retencion IVA FK
    @Column({ nullable: true })
    @ManyToOne(() => BillingsRetentionIva)
    @JoinColumn({ referencedColumnName: 'retention_id', name: 'retention_id' })
    billing_retention_iva?: BillingsRetentionIva
    //User FK
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'biller_id' })
    users: Users
    //Status FK
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: 'status_id' })
    status: ControlStatus

}