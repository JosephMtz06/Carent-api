import { Users } from "../../../users/entities/database/users.entity";
import { Clients } from "../../../clients/entities/database/clients.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ProjectsCurrencies } from "./info-projects/currencies.entity";
import { ProjectsCompanies } from "./info-projects/companies.entity";
import { ControlStatus } from "../../../config/entities/status.entity";

@Entity()
export class Projects {
    @PrimaryGeneratedColumn()
    project_id: number
    @Column({ type: 'text' })
    project_description: string
    @Column({ type: 'date', default: () => 'CURRENT_DATE' })
    hiring_date?: Date
    @Column({ type: 'decimal', precision: 25, scale: 2 })
    project_value: number
    @Column({ type: 'int' })
    project_quotas: number
    @Column({ type: 'decimal', precision: 25, scale: 2 })
    average_rate: number
    @Column({ type: 'date', nullable: true })
    closure_date?: Date
    //FK Client
    @ManyToOne(() => Clients)
    @JoinColumn({ referencedColumnName: 'client_id', name: 'client_id' })
    clients: Clients
    //Partner
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'partner_id' })
    partner: Users
    //Quality Partner FK
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: "user_id", name: "quality_partner_id" })
    quality_partner: Users
    //Manager FK
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: "user_id", name: "manager_id" })
    manager: Users
    //Currency FK
    @ManyToOne(() => ProjectsCurrencies)
    @JoinColumn({ referencedColumnName: "currency_id", name: "currency_id" })
    currency: ProjectsCurrencies
    //Company FK
    @ManyToOne(() => ProjectsCompanies)
    @JoinColumn({ referencedColumnName: "company_id", name: "company_id" })
    company: ProjectsCompanies
    //Status FK
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: "status_id", name: "status_id" })
    status: ControlStatus
}