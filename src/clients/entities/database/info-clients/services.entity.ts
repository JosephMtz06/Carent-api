import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que almacena los servicios" })
export class ClientsServices {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del servicio" })
    service_id: number
    @Column({ type: 'varchar', length: 255, comment: "Nombre del servicio" })
    service_name: string
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: "status_id", foreignKeyConstraintName: "FK_status_services_id" })
    status: ControlStatus
}