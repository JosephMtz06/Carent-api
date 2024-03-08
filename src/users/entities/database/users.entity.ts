import { Exclude } from "class-transformer";
import { IsNotEmpty, IsString } from "class-validator";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";

//Local imports
import { ControlStatus } from "../../../config/entities/status.entity";
import { UsersHierarchyPositions } from "./hierarchies/position-hierarchy.entity";
import { UsersHierarchyDepartments } from "./hierarchies/departments-hierarchy.entity";
import { UsersAddressParishes } from "./info-users/address.entity";
import { UsersIdentity } from "./info-users/identity.entity";

@Entity()
@Unique('unique_fields', ['user_code'])
export class Users {
    @PrimaryGeneratedColumn()
    user_id: number;
    @Column({ type: 'varchar', length: 6 })
    user_code: string;
    @Exclude()
    @Column({ type: 'blob' })
    password: Buffer;
    @Column({ type: 'date', default: () => 'ADDDATE(CURRENT_DATE, INTERVAL 90 DAY)' })
    time_change_password: Date;
    @Column({ type: 'varchar', length: 20 })
    first_name: string;
    @Column({ type: 'varchar', length: 20 })
    second_name: string;
    @Column({ type: 'varchar', length: 20, nullable: true, default: '' })
    first_surname: string;
    @Column({ type: 'varchar', length: 20, nullable: true, default: '' })
    second_surname: string;
    @Column({ type: 'date' })
    birthday: Date;
    //FK Position ID
    @ManyToOne(() => UsersHierarchyPositions, (position) => position.users)
    @JoinColumn({ name: 'position_id' })
    hierarchy_positions: UsersHierarchyPositions
    //FK Department ID
    @ManyToOne(() => UsersHierarchyDepartments, (department) => department.users)
    @JoinColumn({ name: 'department_id' })
    hierarchy_departments: UsersHierarchyDepartments
    //FK Parish ID
    @ManyToOne(() => UsersAddressParishes, (parish) => parish.users)
    @JoinColumn({ name: 'parish_id' })
    address_parishes: UsersAddressParishes
    @Column({ type: 'date', default: () => 'CURRENT_DATE' })
    admission_date: Date;
    @Column({ type: 'date', nullable: true })
    departure_date: Date;
    @Column({ type: 'date', default: () => 'CURRENT_DATE' })
    login_date: Date;
    @Column({ type: 'tinyint', default: 0 })
    is_admin: number;
    //FK Status ID
    @ManyToOne(() => ControlStatus, (status) => status.users)
    @JoinColumn({ name: 'status_id' })
    status: ControlStatus
    //Contact Relations
    @OneToMany(() => UsersContact, (contact) => contact.users)
    contact: UsersContact[]
    //Identity Relations
    @OneToMany(() => UsersIdentity, (identity_user) => identity_user.users)
    identity: UsersIdentity[]
}

@Entity()
export class UsersContact {
    @PrimaryGeneratedColumn()
    contact_id: number
    //FK Users
    @ManyToOne(() => Users, (user) => user.contact)
    @JoinColumn({ name: 'user_id' })
    users: Users
    @Column({ type: 'varchar', length: 255 })
    primary_mail: string;
    @Column({ type: 'varchar', length: 255, nullable: true, default: '' })
    secondary_mail: string;
    @Column({ type: 'varchar', length: 30 })
    primary_phone: string;
    @Column({ type: 'varchar', length: 30, nullable: true, default: '' })
    secondary_phone: string;
}