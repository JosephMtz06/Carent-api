import { ControlNivelsPosition } from "../../../../config/entities/nivel-position.entity";
import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que almacena los tipos de cargos" })
export class UsersPositionType {
    @PrimaryGeneratedColumn({ comment: "Identificador unico de los tipos de cargo" })
    position_type_id: number
    @Column({ type: 'text', comment: "Descripcion del tipo de cargo" })
    position_description: string;
}

@Entity({ comment: "Tabla que contiene los cargos de la empresa" })
export class UsersHierarchyPositions {
    @PrimaryGeneratedColumn({ comment: "Identificador unico de los cargos" })
    position_id: number;
    @Column({ type: 'text', comment: "Nombre del cargo" })
    position_name: string;
    //FK position type
    @ManyToOne(() => UsersPositionType)
    @JoinColumn({ name: 'position_type_id', foreignKeyConstraintName: "FK_type_position_id" })
    position_type: UsersPositionType
    //FK Nivel
    @ManyToOne(() => ControlNivelsPosition)
    @JoinColumn({ name: 'nivel_id', foreignKeyConstraintName: "FK_nivels_position_id" })
    nivel: ControlNivelsPosition
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ name: 'status_id', foreignKeyConstraintName: "FK_status_position_id" })
    status: ControlStatus
}