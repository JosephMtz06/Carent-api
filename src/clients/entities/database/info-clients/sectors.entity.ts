import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que almacena los sectores" })
export class ClientsSectors {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del sector" })
    sector_id: number
    @Column({ type: 'varchar', length: 255, comment: "Nombre del sector" })
    sector_name: string
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ referencedColumnName: 'status_id', name: 'status_id', foreignKeyConstraintName: "FK_status_sector_id" })
    status: ControlStatus
}