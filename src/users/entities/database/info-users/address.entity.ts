import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Users } from "../users.entity";

@Entity()
export class UsersAddressStates {
    @PrimaryGeneratedColumn()
    state_id: number
    @Column({ type: 'text' })
    state_name: string
    @Column({ type: 'varchar', length: 4 })
    iso_31662: string
    //Relation Municipality
    @OneToMany(() => UsersAddressMunicipalities, (municipality) => municipality.address_states)
    address_municipalities: UsersAddressMunicipalities[]
}

@Entity()
export class UsersAddressMunicipalities {
    @PrimaryGeneratedColumn()
    municipality_id: number;
    //FK State
    @ManyToOne(() => UsersAddressStates, (state) => state.address_municipalities)
    @JoinColumn({ name: 'state_id' })
    address_states: UsersAddressStates
    @Column({ type: 'text' })
    municipality_name: string
    //Relation Parishes
    @OneToMany(() => UsersAddressParishes, (parish) => parish.address_municipalities)
    address_parishes: UsersAddressParishes[]
}

@Entity()
export class UsersAddressParishes {
    @PrimaryGeneratedColumn()
    parish_id: number;
    //FK Municipality
    @ManyToOne(() => UsersAddressMunicipalities, (municipality) => municipality.address_parishes)
    @JoinColumn({ name: 'municipality_id' })
    address_municipalities: UsersAddressMunicipalities
    @Column({ type: 'text' })
    parish_name: string
    //Users Relations
    @OneToMany(() => Users, (user) => user.address_parishes)
    users: Users[]
}