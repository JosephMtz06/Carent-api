import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Users } from "../users.entity";

@Entity()
export class UsersIdentityType {
    @PrimaryGeneratedColumn()
    identity_type_id: number;
    @Column({ type: 'varchar', length: 5 })
    identity_abbreviation: string
    @Column({ type: 'varchar', length: 20 })
    identity_description: string
    //Users Identity 
    @OneToMany(() => UsersIdentity, (identity_user) => identity_user.identity_type)
    users_identity: UsersIdentity[]
}

@Entity()
export class UsersIdentity {
    @PrimaryGeneratedColumn()
    identity_id: number
    //Users FK
    @ManyToOne(() => Users, (user) => user.identity)
    @JoinColumn({ name: 'user_id' })
    users: Users
    //Identity Type FK
    @ManyToOne(() => UsersIdentityType, (identity_type) => identity_type.users_identity)
    @JoinColumn({ name: 'identity_type_id' })
    identity_type: UsersIdentityType
    @Column({ type: 'varchar', length: 255 })
    identity_number: string
}