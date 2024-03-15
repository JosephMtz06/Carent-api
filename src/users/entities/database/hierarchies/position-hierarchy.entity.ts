import { ControlNivelsPosition } from "../../../../config/entities/nivel-position.entity";
import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class UsersPositionType {
    @PrimaryGeneratedColumn()
    position_type_id: number
    @Column({ type: 'text' })
    position_description: string;
}

@Entity()
export class UsersHierarchyPositions {
    @PrimaryGeneratedColumn()
    position_id: number;
    @Column({ type: 'text' })
    position_name: string;
    //FK position type
    @ManyToOne(() => UsersPositionType)
    @JoinColumn({ name: 'position_type_id' })
    position_type: UsersPositionType
    //FK Nivel
    @ManyToOne(() => ControlNivelsPosition)
    @JoinColumn({ name: 'nivel_id' })
    nivel: ControlNivelsPosition
    //FK Status
    @ManyToOne(() => ControlStatus)
    @JoinColumn({ name: 'status_id' })
    status: ControlStatus
}