import { Projects } from "../../../projects/entities/database/projects.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { BillingsConcepts } from "./concepts/concepts.entity";
import { BillingsIva } from "./taxes/iva.entity";
import { BillingsIslr } from "./taxes/islr.entity";
import { BillingsRetentionIva } from "./taxes/iva-retention.entity";
import { Users } from "../../../users/entities/database/users.entity";
import { ControlStatus } from "../../../config/entities/status.entity";

@Entity({ comment: "Tabla que almacena la informacion de las facturas" })
export class Billings {
    @PrimaryGeneratedColumn({ comment: "Identificador unico de la factura" })
    billing_id: number
    @Column({ type: 'text', comment: "Descripcion de la factura" })
    billing_description: string
    @Column({ type: 'varchar', length: 20, comment: "Numero de la factura" })
    billing_number: string
    @Column({ type: 'decimal', precision: 25, scale: 2, comment: "Valor de la factura" })
    billing_value: number
    @Column({ type: 'varchar', length: 20, nullable: true, comment: "Numero de control de la factura (Si aplica)" })
    control_number?: string
    @Column({ type: 'text', nullable: true, comment: "Observaciones al momento de facturar" })
    billing_observations?: string
    @Column({ type: 'date', default: () => 'CURRENT_DATE', comment: "Fecha de registro de la factura" })
    billing_date?: Date
    @Column({ type: 'date', nullable: true, comment: "Fecha de pago de la factura" })
    payment_date?: Date
    //Auto Reference
    @ManyToOne(() => Billings)
    @JoinColumn({ referencedColumnName: 'billing_id', name: 'billing_cancel_id', foreignKeyConstraintName: "FK_bill_bill_id" })
    billing_cancel?: Billings
    //Projects FK
    @ManyToOne(() => Projects)
    @JoinColumn({ referencedColumnName: 'project_id', name: 'project_id', foreignKeyConstraintName: "FK_project_bill_id" })
    projects: Projects
    //Billing Concept FK
    @ManyToOne(() => BillingsConcepts)
    @JoinColumn({ referencedColumnName: 'bill_concept_id', name: 'bill_concept_id', foreignKeyConstraintName: "FK_billcon_bill_id" })
    billing_concept: BillingsConcepts
    //IVA FK
    @ManyToOne(() => BillingsIva)
    @JoinColumn({ referencedColumnName: 'iva_id', name: 'iva_id', foreignKeyConstraintName: "FK_iva_bill_id" })
    billing_iva?: BillingsIva
    //ISLR FK
    @ManyToOne(() => BillingsIslr)
    @JoinColumn({ referencedColumnName: 'islr_id', name: 'islr_id', foreignKeyConstraintName: "FK_islr_bill_id" })
    billing_islr?: BillingsIslr
    //Retencion IVA FK
    @ManyToOne(() => BillingsRetentionIva)
    @JoinColumn({ referencedColumnName: 'retention_id', name: 'retention_id', foreignKeyConstraintName: "FK_ret_bill_id" })
    billing_retention_iva?: BillingsRetentionIva
    //User FK
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'biller_id', foreignKeyConstraintName: "FK_biller_user_id" })
    users: Users
    //Status FK
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: 'status_id', foreignKeyConstraintName: "FK_status_bill_id" })
    status: ControlStatus

}