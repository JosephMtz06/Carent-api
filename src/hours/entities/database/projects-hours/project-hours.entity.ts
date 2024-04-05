import { ProjectsUsersAssigned } from "../../../../projects/entities/database/assigned/users-assigned.entity";
import { Users } from "../../../../users/entities/database/users.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { LoadStatus } from "../status-load.entity";

@Entity()
export class LoadProjectHours {
    @PrimaryGeneratedColumn()
    project_hour_id: number
    @Column({ type: 'date', default: () => 'CURRENT_DATE' })
    register_date?: Date
    @Column({ type: 'decimal', precision: 3, scale: 1 })
    register_hour: number
    @Column({ type: 'longtext', nullable: true })
    project_load_observation: string
    //User FK
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'user_id' })
    users: Users
    //Supervisor User FK
    @ManyToOne(() => ProjectsUsersAssigned)
    @JoinColumn({ referencedColumnName: 'user_assigned_id', name: 'user_assigned_id' })
    user_assigned: ProjectsUsersAssigned
    //Status Load FK
    @ManyToOne(() => LoadStatus)
    @JoinColumn({ referencedColumnName: 'status_load_id', name: 'status_load_id' })
    status_load: LoadStatus
}