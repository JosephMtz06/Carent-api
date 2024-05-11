import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla que almacena los tipos de jerarquia en cargos de auditoria" })
export class ControlNivelsPosition {
    @PrimaryGeneratedColumn({ comment: "Identificador unico del nivel" })
    nivel_id: number
    @Column({ type: 'text', comment: "Descripcion del nivel de jerarquia" })
    nivel_description: string
    @Column({ type: 'decimal', precision: 25, scale: 2, comment: "Porcentaje de carga a proyectos" })
    nivel_percen: number
}