import { Users } from "../../../users/entities/database/users.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ClientsCountries } from "./info-clients/countres.entity";
import { ClientsSectors } from "./info-clients/sectors.entity";
import { ClientsServices } from "./info-clients/services.entity";
import { ControlStatus } from "../../../config/entities/status.entity";

@Entity({ comment: "Tabla que almacena la informacion del cliente" })
export class Clients {
    @PrimaryGeneratedColumn({ comment: "Identificador del cliente" })
    client_id: number
    //FK Users
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: "user_id", name: "partner_user_id", foreignKeyConstraintName: "FK_partner_client_id" })
    users: Users
    @Column({ type: 'varchar', length: 11, unique: true, comment: "Codigo del cliente. Valor Unico" })
    client_code: string
    @Column({ type: 'varchar', length: 15, comment: "RIF del cliente" })
    rif: string
    @Column({ type: 'int', nullable: true, comment: "NIT del cliente" })
    nit?: number
    @Column({ type: 'varchar', length: 500, comment: "Nombre de la empresa" })
    bussiness_name: string
    //FK Countries
    @ManyToOne(() => ClientsCountries)
    @JoinColumn({ referencedColumnName: "country_id", name: "country_id", foreignKeyConstraintName: "FK_country_client_id" })
    countries: ClientsCountries
    @Column({ type: 'text', comment: "Correo de la empresa" })
    client_address: string
    @Column({ type: 'varchar', length: 20, comment: "Numero de la empresa" })
    tax_phone: string
    @Column({ type: 'varchar', length: 250, default: "", comment: "Pagina de la empresa (si tiene)" })
    website?: string
    @Column({ type: 'varchar', length: 100, comment: "Correo de la empresa" })
    tax_mail: string
    //FK Sector
    @ManyToOne(() => ClientsSectors)
    @JoinColumn({ referencedColumnName: "sector_id", name: "sector_id", foreignKeyConstraintName: "FK_sector_client_id" })
    sectors: ClientsSectors
    //FK Services
    @ManyToOne(() => ClientsServices)
    @JoinColumn({ referencedColumnName: "service_id", name: "service_id", foreignKeyConstraintName: "FK_service_client_id" })
    services: ClientsServices
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: "status_id", name: "status_id", foreignKeyConstraintName: "FK_status_client_id" })
    status: ControlStatus
}