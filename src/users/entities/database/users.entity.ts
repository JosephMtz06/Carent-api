import { Exclude } from "class-transformer";
import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn, Unique } from "typeorm";

//Local imports
import { ControlStatus } from "../../../config/entities/status.entity";
import { UsersHierarchyPositions } from "./hierarchies/position-hierarchy.entity";
import { UsersHierarchyDepartments } from "./hierarchies/departments-hierarchy.entity";
import { UsersAddressParishes } from "./info-users/address.entity";
import { UsersIdentity } from "./info-users/identity.entity";
import { UsersContact } from "./info-users/contact.entity";

@Entity()
export class Users {
    @PrimaryGeneratedColumn()
    user_id: number;
    @Column({ type: 'varchar', length: 6, unique: true })
    user_code: string;
    @Exclude()
    @Column({ type: 'blob' })
    password: Buffer;
    @Column({ type: 'date', default: () => 'ADDDATE(CURRENT_DATE, INTERVAL 90 DAY)' })
    time_change_password: Date;
    @Column({ type: 'varchar', length: 20 })
    first_name: string;
    @Column({ type: 'varchar', length: 20, nullable: true, default: '' })
    second_name?: string;
    @Column({ type: 'varchar', length: 20 })
    first_surname: string;
    @Column({ type: 'varchar', length: 20, nullable: true, default: '' })
    second_surname?: string;
    @Column({ type: 'date' })
    birthday: Date;
    //FK Position ID
    @ManyToOne(() => UsersHierarchyPositions)
    @JoinColumn({ name: 'position_id', referencedColumnName: 'position_id' })
    hierarchy_positions: UsersHierarchyPositions
    //FK Department ID
    @ManyToOne(() => UsersHierarchyDepartments)
    @JoinColumn({ name: 'department_id', referencedColumnName: 'department_id' })
    hierarchy_departments: UsersHierarchyDepartments
    //FK Parish ID
    @ManyToOne(() => UsersAddressParishes)
    @JoinColumn({ name: 'parish_id', referencedColumnName: 'parish_id' })
    address_parishes: UsersAddressParishes
    @Column({ type: 'date', default: () => 'CURRENT_DATE' })
    admission_date?: Date;
    @Column({ type: 'date', nullable: true })
    departure_date?: Date;
    @Column({ type: 'date', default: () => 'CURRENT_DATE' })
    login_date: Date;
    @Column({ type: 'tinyint', default: 0 })
    is_admin: number;
    //FK Status ID
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ name: 'status_id' })
    status: ControlStatus
    //Contact FK
    @OneToOne(() => UsersContact, { cascade: true })
    @JoinColumn({ name: 'contact_id', referencedColumnName: 'contact_id' })
    contact: UsersContact
    //Identity FK
    @OneToOne(() => UsersIdentity, { cascade: true })
    @JoinColumn({ name: 'identity_id', referencedColumnName: 'identity_id' })
    identity: UsersIdentity
}