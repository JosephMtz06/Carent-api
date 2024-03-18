import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ClientsCountries {
    @PrimaryGeneratedColumn()
    country_id: number
    @Column({ type: 'varchar', length: 300 })
    country_name: string
    @Column({ type: 'varchar', length: 300 })
    iso3: string
    @Column({ type: 'varchar', length: 255 })
    phone_code: string
}