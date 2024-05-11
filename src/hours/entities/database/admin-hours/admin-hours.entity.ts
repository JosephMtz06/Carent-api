import { Users } from "../../../../users/entities/database/users.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { LoadAdminConcept } from "./concepts-admin.entity";
import { LoadStatus } from "../status-load.entity";

@Entity({ comment: "Tabla que almacena los registros de carga de horas administrativas" })
export class LoadAdminHours {
    @PrimaryGeneratedColumn({ comment: "Identificador unico de las horas administrativas" })
    admin_hour_id: number
    @Column({ type: 'date', default: () => 'CURRENT_DATE', comment: "Fecha de registro de la hora administrativa" })
    register_date?: Date
    @Column({ type: 'decimal', precision: 3, scale: 1, comment: "Cantidad de horas registradas" })
    register_hour: number
    @Column({ type: 'longtext', nullable: true, comment: "Descripcion de lo realizado" })
    admin_load_observation: string
    @Column({ type: 'date', nullable: true, comment: "Fecha de aprobacion de las horas" })
    approved_date?: Date
    //User FK
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'user_id', foreignKeyConstraintName: "FK_user_adhour_id" })
    users: Users
    //Admin Hours Concepts FK
    @ManyToOne(() => LoadAdminConcept)
    @JoinColumn({ referencedColumnName: 'admin_hour_concept_id', name: 'admin_hour_concept_id', foreignKeyConstraintName: "FK_admcon_adhour_id" })
    admin_concept: LoadAdminConcept
    //Supervisor User FK
    @ManyToOne(() => Users)
    @JoinColumn({ referencedColumnName: 'user_id', name: 'approved_by', foreignKeyConstraintName: "FK_approved_user_id" })
    approved_by?: Users
    //Status Load FK
    @ManyToOne(() => LoadStatus)
    @JoinColumn({ referencedColumnName: 'status_load_id', name: 'status_load_id', foreignKeyConstraintName: "FK_lostatus_adhour_id" })
    status_load: LoadStatus

}