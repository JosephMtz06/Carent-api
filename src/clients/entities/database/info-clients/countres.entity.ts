import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que almacena los paises" })
export class ClientsCountries {
    @PrimaryGeneratedColumn({ comment: "Identificador del pais" })
    country_id: number
    @Column({ type: 'varchar', length: 300, comment: "Nombre del pais" })
    country_name: string
    @Column({ type: 'varchar', length: 300, comment: "ISO del pais o abreviacion" })
    iso3: string
    @Column({ type: 'varchar', length: 255, comment: "Codigo de area del pais" })
    phone_code: string
}