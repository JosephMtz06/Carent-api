import { Users } from "../../../users/entities/database/users.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ClientsCountries } from "./info-clients/countres.entity";
import { ClientsSectors } from "./info-clients/sectors.entity";
import { ClientsServices } from "./info-clients/services.entity";
import { ControlStatus } from "../../../config/entities/status.entity";

@Entity()
export class Clients {
    @PrimaryGeneratedColumn()
    client_id: number
    //FK Users
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: "user_id", name: "partner_user_id" })
    users: Users
    @Column({ type: 'varchar', length: 11, unique: true })
    client_code: string
    @Column({ type: 'varchar', length: 15 })
    rif: string
    @Column({ type: 'int', nullable: true })
    nit?: number
    @Column({ type: 'varchar', length: 500 })
    bussiness_name: string
    //FK Countries
    @ManyToOne(() => ClientsCountries)
    @JoinColumn({ referencedColumnName: "country_id", name: "country_id" })
    countries: ClientsCountries
    @Column({ type: 'text' })
    client_address: string
    @Column({ type: 'varchar', length: 20 })
    tax_phone: string
    @Column({ type: 'varchar', length: 250, default: "" })
    website?: string
    @Column({ type: 'varchar', length: 100 })
    tax_mail: string
    //FK Sector
    @ManyToOne(() => ClientsSectors)
    @JoinColumn({ referencedColumnName: "sector_id", name: "sector_id" })
    sectors: ClientsSectors
    //FK Services
    @ManyToOne(() => ClientsServices)
    @JoinColumn({ referencedColumnName: "service_id", name: "service_id" })
    services: ClientsServices
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: "status_id", name: "status_id" })
    status: ControlStatus
}