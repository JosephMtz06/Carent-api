import { ProjectsUsersAssigned } from "../../../../projects/entities/database/assigned/users-assigned.entity";
import { Users } from "../../../../users/entities/database/users.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { LoadStatus } from "../status-load.entity";

@Entity({ comment: "Tabla que almacena las horas cargadas a proyecto" })
export class LoadProjectHours {
    @PrimaryGeneratedColumn({ comment: "Identificador unico de la carga a proyecto" })
    project_hour_id: number
    @Column({ type: 'date', default: () => 'CURRENT_DATE', comment: "Fecha de registro de la carga a proyecto" })
    register_date?: Date
    @Column({ type: 'decimal', precision: 3, scale: 1, comment: "Cantidad de horas registradas a proyecto" })
    register_hour: number
    @Column({ type: 'longtext', nullable: true, comment: "Descripcion de lo realizado en la carga" })
    project_load_observation: string
    //User FK
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'user_id', foreignKeyConstraintName: "FK_user_prohour_id" })
    users: Users
    //Supervisor User FK
    @ManyToOne(() => ProjectsUsersAssigned)
    @JoinColumn({ referencedColumnName: 'user_assigned_id', name: 'user_assigned_id', foreignKeyConstraintName: "FK_userasig_prohour_id" })
    user_assigned: ProjectsUsersAssigned
    //Status Load FK
    @ManyToOne(() => LoadStatus)
    @JoinColumn({ referencedColumnName: 'status_load_id', name: 'status_load_id', foreignKeyConstraintName: "FK_lostatus_prohour_id" })
    status_load: LoadStatus
}