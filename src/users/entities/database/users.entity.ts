import { Exclude } from "class-transformer";
import { Column, Entity, Index, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn, Unique } from "typeorm";

//Local imports
import { ControlStatus } from "../../../config/entities/status.entity";
import { UsersHierarchyPositions } from "./hierarchies/position-hierarchy.entity";
import { UsersHierarchyDepartments } from "./hierarchies/departments-hierarchy.entity";
import { UsersAddressParishes } from "./info-users/address.entity";
import { UsersIdentity } from "./info-users/identity.entity";
import { UsersContact } from "./info-users/contact.entity";

@Entity({ comment: "Tabla que almacena la información de los usuarios" })
export class Users {
    @PrimaryGeneratedColumn({ comment: "Identificador del usuario" })
    user_id: number;
    @Index({ unique: true })
    @Column({ type: 'varchar', length: 6, comment: "Codigo del Usuario. Dato Unico" })
    user_code: string;
    @Exclude()
    @Index({ unique: false })
    @Column({ type: 'blob', comment: "Contraseña del usuario" })
    password: Buffer;
    @Column({ type: 'date', default: () => 'DATE_ADD(CURRENT_DATE, INTERVAL 90 DAY)', comment: "Fecha para cambio de contraseña" })
    time_change_password: Date;
    @Column({ type: 'varchar', length: 20, comment: "Primer Nombre del usuario" })
    first_name: string;
    @Column({ type: 'varchar', length: 20, nullable: true, default: '', comment: "Segundo Nombre del usuario" })
    second_name?: string;
    @Column({ type: 'varchar', length: 20, comment: "Primer Apellido del usuario" })
    first_surname: string;
    @Column({ type: 'varchar', length: 20, nullable: true, default: '', comment: "Segundo apellido del usuario" })
    second_surname?: string;
    @Column({ type: 'date', comment: "Fecha de cumpleaños" })
    birthday: Date;
    //FK Position ID
    @ManyToOne(() => UsersHierarchyPositions)
    @JoinColumn({ name: 'position_id', referencedColumnName: 'position_id', foreignKeyConstraintName: 'FK_position_user_id' })
    hierarchy_positions: UsersHierarchyPositions
    //FK Department ID
    @ManyToOne(() => UsersHierarchyDepartments)
    @JoinColumn({ name: 'department_id', referencedColumnName: 'department_id', foreignKeyConstraintName: 'FK_department_user_id' })
    hierarchy_departments: UsersHierarchyDepartments
    //FK Parish ID
    @ManyToOne(() => UsersAddressParishes)
    @JoinColumn({ name: 'parish_id', referencedColumnName: 'parish_id', foreignKeyConstraintName: 'FK_address_user_id' })
    address_parishes: UsersAddressParishes
    @Column({ type: 'date', default: () => 'CURRENT_DATE', comment: "Fecha de ingreso" })
    admission_date?: Date;
    @Column({ type: 'date', nullable: true, comment: "Fecha de egreso" })
    departure_date?: Date;
    @Column({ type: 'date', default: () => 'CURRENT_DATE', comment: "Fecha de ultimo inicio de sesión" })
    login_date: Date;
    @Column({ type: 'tinyint', default: 0, comment: "Define si el usuario en cuestión es Admin" })
    is_admin: number;
    //FK Status ID
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ name: 'status_id', foreignKeyConstraintName: "FK_status_user_id" })
    status: ControlStatus
    //Contact FK
    @OneToOne(() => UsersContact, { cascade: true })
    @JoinColumn({ name: 'contact_id', referencedColumnName: 'contact_id', foreignKeyConstraintName: 'FK_contact_user_id' })
    contact: UsersContact
    //Identity FK
    @OneToOne(() => UsersIdentity, { cascade: true })
    @JoinColumn({ name: 'identity_id', referencedColumnName: 'identity_id', foreignKeyConstraintName: 'FK_identity_user_id' })
    identity: UsersIdentity
}