import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que lamacena la informacion de los Estados" })
export class UsersAddressStates {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del estado" })
    state_id: number
    @Column({ type: 'text', comment: "Nombre del estado" })
    state_name: string
    @Column({ type: 'varchar', length: 4, comment: "ISO del estado, o abreviación" })
    iso_31662: string
}

@Entity({ comment: "Tabla que contiene los municipios" })
export class UsersAddressMunicipalities {
    @PrimaryGeneratedColumn({ comment: "Identificador unico de los municipios" })
    municipality_id: number;
    //FK State
    @ManyToOne(() => UsersAddressStates)
    @JoinColumn({ name: 'state_id', foreignKeyConstraintName: "FK_state_municipalities_id" })
    address_states: UsersAddressStates
    @Column({ type: 'text', comment: "Nombre del municipio" })
    municipality_name: string
}

@Entity({ comment: "Tabla que almacena las parroquias" })
export class UsersAddressParishes {
    @PrimaryGeneratedColumn({ comment: "Identificador unico de parroquias" })
    parish_id: number;
    //FK Municipality
    @ManyToOne(() => UsersAddressMunicipalities)
    @JoinColumn({ name: 'municipality_id', foreignKeyConstraintName: "FK_municipality_parishes_id" })
    address_municipalities: UsersAddressMunicipalities
    @Column({ type: 'text', comment: "Nombre de la parroquia" })
    parish_name: string
}