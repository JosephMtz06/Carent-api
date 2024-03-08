import { ControlNivelsPosition } from "../../../../config/entities/nivel-position.entity";
import { ControlStatus } from "../../../../config/entities/status.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Users } from "../users.entity";

@Entity()
export class UsersPositionType {
    @PrimaryGeneratedColumn()
    position_type_id: number
    @Column({ type: 'text' })
    position_description: string;

    @OneToMany(() => UsersHierarchyPositions, (position) => position.position_type)
    hierarchy_positions: UsersHierarchyPositions[]
}

@Entity()
export class UsersHierarchyPositions {
    @PrimaryGeneratedColumn()
    position_id: number;
    @Column({ type: 'text' })
    position_name: string;
    //FK position type
    @ManyToOne(() => UsersPositionType, (type) => type.hierarchy_positions)
    @JoinColumn({ name: 'position_type_id' })
    position_type: UsersPositionType
    //FK Nivel
    @ManyToOne(() => ControlNivelsPosition, (nivel) => nivel.hierarchy_positions)
    @JoinColumn({ name: 'nivel_id' })
    nivel: ControlNivelsPosition
    //FK Status
    @ManyToOne(() => ControlStatus, (status) => status.hierarchy_positions)
    @JoinColumn({ name: 'status_id' })
    status: ControlStatus
    //Users Relation
    @OneToMany(() => Users, (user) => user.hierarchy_positions)
    users: Users[]
}