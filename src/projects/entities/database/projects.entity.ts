import { Users } from "../../../users/entities/database/users.entity";
import { Clients } from "../../../clients/entities/database/clients.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ProjectsCurrencies } from "./info-projects/currencies.entity";
import { ProjectsCompanies } from "./info-projects/companies.entity";
import { ControlStatus } from "../../../config/entities/status.entity";

@Entity({ comment: "Tabla que almacena la informacion de los proyectos" })
export class Projects {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del proyecto" })
    project_id: number
    @Column({ type: 'text', comment: "Nombre del proyecto" })
    project_description: string
    @Column({ type: 'date', default: () => 'CURRENT_DATE', comment: "Fecha del contrato" })
    hiring_date?: Date
    @Column({ type: 'decimal', precision: 25, scale: 2, comment: "Valor del contrato" })
    project_value: number
    @Column({ type: 'int', comment: "Numero de cuotas a cobrar" })
    project_quotas: number
    @Column({ type: 'decimal', precision: 25, scale: 2, comment: "Tasa inicial del contrato" })
    average_rate: number
    @Column({ type: 'date', nullable: true, comment: "Fecha del contrato (En caso que este cerrado)" })
    closure_date?: Date
    //FK Client
    @ManyToOne(() => Clients)
    @JoinColumn({ referencedColumnName: 'client_id', name: 'client_id', foreignKeyConstraintName: "FK_client_project_id" })
    clients: Clients
    //Partner
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'partner_id', foreignKeyConstraintName: "FK_partner_project_id" })
    partner: Users
    //Quality Partner FK
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: "user_id", name: "quality_partner_id", foreignKeyConstraintName: "FK_qpartner_project_id" })
    quality_partner: Users
    //Manager FK
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: "user_id", name: "manager_id", foreignKeyConstraintName: "FK_manager_project_id" })
    manager: Users
    //Currency FK
    @ManyToOne(() => ProjectsCurrencies)
    @JoinColumn({ referencedColumnName: "currency_id", name: "currency_id", foreignKeyConstraintName: "FK_currencies_project_id" })
    currency: ProjectsCurrencies
    //Company FK
    @ManyToOne(() => ProjectsCompanies)
    @JoinColumn({ referencedColumnName: "company_id", name: "company_id", foreignKeyConstraintName: "FK_companies_project_id" })
    company: ProjectsCompanies
    //Status FK
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: "status_id", name: "status_id", foreignKeyConstraintName: "FK_status_project_id" })
    status: ControlStatus
}