import { Users } from "../../../../users/entities/database/users.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { LoadAdminConcept } from "./concepts-admin.entity";
import { LoadStatus } from "../status-load.entity";

@Entity()
export class LoadAdminHours {
    @PrimaryGeneratedColumn()
    admin_hour_id: number
    @Column({ type: 'date', default: () => 'CURRENT_DATE' })
    register_date?: Date
    @Column({ type: 'decimal', precision: 3, scale: 1 })
    register_hour: number
    @Column({ type: 'longtext', nullable: true })
    admin_load_observation: string
    @Column({ type: 'date', nullable: true })
    approved_date?: Date
    //User FK
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'user_id' })
    users: Users
    //Admin Hours Concepts FK
    @ManyToOne(() => LoadAdminConcept)
    @JoinColumn({ referencedColumnName: 'admin_hour_concept_id', name: 'admin_hour_concept_id' })
    admin_concept: LoadAdminConcept
    //Supervisor User FK
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'approved_by' })
    approved_by?: Users
    //Status Load FK
    @ManyToOne(() => LoadStatus)
    @JoinColumn({ referencedColumnName: 'status_load_id', name: 'status_load_id' })
    status_load: LoadStatus

}