import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class UsersAddressStates {
    @PrimaryGeneratedColumn()
    state_id: number
    @Column({ type: 'text' })
    state_name: string
    @Column({ type: 'varchar', length: 4 })
    iso_31662: string
}

@Entity()
export class UsersAddressMunicipalities {
    @PrimaryGeneratedColumn()
    municipality_id: number;
    //FK State
    @ManyToOne(() => UsersAddressStates)
    @JoinColumn({ name: 'state_id' })
    address_states: UsersAddressStates
    @Column({ type: 'text' })
    municipality_name: string
}

@Entity()
export class UsersAddressParishes {
    @PrimaryGeneratedColumn()
    parish_id: number;
    //FK Municipality
    @ManyToOne(() => UsersAddressMunicipalities)
    @JoinColumn({ name: 'municipality_id' })
    address_municipalities: UsersAddressMunicipalities
    @Column({ type: 'text' })
    parish_name: string
}