import { PartialType } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";
import { ICreateConfig } from "src/interfaces/config.interface";
import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Entity({ comment: "Tabla dedicada a las configuraciones web" })
export class Config {
    @PrimaryGeneratedColumn({ comment: "Identificador unico de la configuracion" })
    config_id: number;
    @Column({ type: 'text', unique: true, comment: "Descripcion del tipo de configuracion", length: 255 })
    config_description: string;
    @Index({ unique: false })
    @Column({ type: 'blob', comment: "Valor de la configuracion, encriptado", length: 255 })
    config_value: Buffer;
}

export class CreateConfig implements ICreateConfig {
    @IsNotEmpty()
    @IsString()
    config_description: string;

    @IsNotEmpty()
    @IsString()
    config_value: string;
}

export class UpdateConfig extends PartialType(CreateConfig) { }