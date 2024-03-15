import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class UsersIdentityType {
    @PrimaryGeneratedColumn()
    identity_type_id: number;
    @Column({ type: 'varchar', length: 5 })
    identity_abbreviation: string
    @Column({ type: 'varchar', length: 20 })
    identity_description: string
}

@Entity()
export class UsersIdentity {
    @PrimaryGeneratedColumn()
    identity_id: number
    //IdentityType Relations
    @ManyToOne(() => UsersIdentityType)
    @JoinColumn({ name: 'identity_type_id' })
    identity_type: UsersIdentityType
    @Column({ type: 'varchar', length: 255 })
    identity_number: string
}