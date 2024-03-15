import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class UsersContact {
    @PrimaryGeneratedColumn()
    contact_id: number
    //Users Relations
    @Column({ type: 'varchar', length: 255 })
    primary_mail: string;
    @Column({ type: 'varchar', length: 255, nullable: true, default: '' })
    secondary_mail?: string;
    @Column({ type: 'varchar', length: 30 })
    primary_phone: string;
    @Column({ type: 'varchar', length: 30, nullable: true, default: '' })
    secondary_phone?: string;
}