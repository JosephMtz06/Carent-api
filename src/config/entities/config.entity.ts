import { PartialType } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";
import { ICreateConfig } from "src/interfaces/config.interface";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Config {
    @PrimaryGeneratedColumn()
    config_id: number;
    @Column({ type: 'text', unique: true })
    config_description: string;
    @Column({ type: 'blob' })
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